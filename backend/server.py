import asyncio
import logging
import os
import random
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, Query
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

INDEXES: dict = {
    "service_requests": [
        IndexModel([("bookingId", ASCENDING)], name="bookingId", unique=True),
        IndexModel([("createdAt", DESCENDING)], name="createdAt_desc"),
    ],
    "contact_inquiries": [
        IndexModel([("inquiryId", ASCENDING)], name="inquiryId", unique=True),
        IndexModel([("createdAt", DESCENDING)], name="createdAt_desc"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class ServiceRequestCreate(BaseModel):
    fullName: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(pattern=r"^\+?[0-9\s().-]{7,25}$")
    address: str = Field(min_length=8, max_length=300)
    serviceCategory: str = Field(min_length=2, max_length=80)
    preferredDate: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    preferredTime: str = Field(default="Flexible", max_length=40)
    urgency: str = Field(default="standard", max_length=20)
    description: str = Field(min_length=10, max_length=2000)


class ServiceRequestOut(BaseModel):
    model_config = ConfigDict(extra="ignore")

    bookingId: str
    status: str
    fullName: str
    email: str
    phone: str
    address: str
    serviceCategory: str
    preferredDate: str
    preferredTime: str
    urgency: str
    description: str
    createdAt: datetime


class ContactInquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=25)
    subject: str = Field(min_length=3, max_length=150)
    message: str = Field(min_length=10, max_length=3000)


class ContactInquiryOut(BaseModel):
    model_config = ConfigDict(extra="ignore")

    inquiryId: str
    status: str
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str
    createdAt: datetime


async def unique_reference(collection: str, field: str, prefix: str) -> str:
    for _ in range(6):
        ref = f"{prefix}-{random.randint(10000, 99999)}"
        if not await db[collection].find_one({field: ref}):
            return ref
    return f"{prefix}-{int(datetime.now(timezone.utc).timestamp())}"


@api_router.get("/")
async def root():
    return {"message": "QuickFix Home API is running"}


@api_router.post("/service-requests", response_model=ServiceRequestOut)
async def create_service_request(payload: ServiceRequestCreate):
    booking_id = await unique_reference("service_requests", "bookingId", "QF")
    doc = payload.model_dump()
    doc.update({"bookingId": booking_id, "status": "received", "createdAt": utc_now_iso()})
    await db.service_requests.insert_one(doc)
    return ServiceRequestOut(**doc)


@api_router.get("/service-requests", response_model=List[ServiceRequestOut])
async def list_service_requests(limit: int = Query(20, ge=1, le=100)):
    docs = await db.service_requests.find({}, {"_id": 0}).sort("createdAt", DESCENDING).limit(limit).to_list(limit)
    return docs


@api_router.post("/contact-inquiries", response_model=ContactInquiryOut)
async def create_contact_inquiry(payload: ContactInquiryCreate):
    inquiry_id = await unique_reference("contact_inquiries", "inquiryId", "INQ")
    doc = payload.model_dump()
    doc.update({"inquiryId": inquiry_id, "status": "received", "createdAt": utc_now_iso()})
    await db.contact_inquiries.insert_one(doc)
    return ContactInquiryOut(**doc)


@api_router.get("/contact-inquiries", response_model=List[ContactInquiryOut])
async def list_contact_inquiries(limit: int = Query(20, ge=1, le=100)):
    docs = await db.contact_inquiries.find({}, {"_id": 0}).sort("createdAt", DESCENDING).limit(limit).to_list(limit)
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
