# QuickFix Home — Product Requirements & Build Log

## Original Problem Statement
Create a modern, professional, responsive website called **QuickFix Home**, an online home maintenance and repair service platform. Homeowners explore services, request repairs, and contact the company. Navy blue / white / light blue palette, large hero, modern fonts, high-quality images, responsive, smooth scrolling, hover effects, subtle animations. Pages: Homepage, Services, Request a Service, About Us, Contact. Interactive: working nav, service selection, validated request form with confirmation, search/filter services, mobile-friendly navigation. User confirmed (ask_human): **service requests & contact messages stored in a real database (full backend)**; **exactly the 5 pages in the brief, no admin panel**.

## Architecture
- **Frontend**: React 19 (CRA + craco), react-router-dom v7, Tailwind CSS, framer-motion (reveals/micro-interactions), lenis (smooth momentum scroll), sonner (toasts), react-hook-form + zod (form validation), lucide-react icons.
- **Backend**: FastAPI on 0.0.0.0:8001 (all routes `/api` prefixed), MongoDB via motor (MONGO_URL / DB_NAME from backend/.env).
- **Collections**: `service_requests` (unique bookingId QF-##### index), `contact_inquiries` (unique inquiryId INQ-##### index).
- **Endpoints**: POST+GET `/api/service-requests`, POST+GET `/api/contact-inquiries`, GET `/api/`. Pydantic v2 validation (EmailStr, phone/date patterns) → 422 on invalid.
- **Design system**: Navy #0A142F / Porcelain #F8FAFC / Glacier #0284C7–#38BDF8, Plus Jakarta Sans headings, Inter body, JetBrains Mono eyebrows. Original SVG "Q" logo mark used in navbar, footer, and as /favicon.svg.

## Pages (all implemented 2026-12-02)
1. **Home** — glass sticky nav with Live Dispatch badge, kinetic masked line-by-line hero ("Your Home, Our Priority.") + parallax framed hero photo with floating dispatch badge, editorial marquee ticker, popular services bento (3 cards), QuickFix Standard (4 guarantees), verified reviews, navy CTA banner, footer.
2. **Services** — search input + category filter pills (counts), 5 service cards (photo, description, coverage, rate, Book Now → prefilled request), bento spans [3,3,2,2,2], empty-state recovery, FAQ accordion.
3. **Request a Service** — zod-validated form (name/email/phone/address/category/date/time slot/urgency/description), category prefilled from `?service=` param, dispatch timeline sidebar + emergency card, POST to backend, animated confirmation screen with booking reference; toast + error banner states.
4. **About Us** — navy manifesto with kinetic headline, principles (3 pillars), animated stat counters, trade leadership cards, CTA banner.
5. **Contact** — contact cards (phone/email/HQ), business hours with live Open-Now badge, validated contact form persisted to backend (inline success banner + toast), coverage section with animated radar visual.

## Verified (2026-12-02)
- curl: POST service-requests (QF-91941, QF-70333 stored, status "received"), POST contact-inquiries (INQ-88464 stored), invalid payload → 422, GETs list stored docs.
- Screenshots: home desktop 1440 (no overflow-x), request flow end-to-end (empty-submit validation → filled submit → confirmation QF-70333), services search "leak" filter → 1 card, empty state + reset, mobile 390 (no overflow, hamburger drawer works). Fixed during verify: stale index.html serving (frontend restart) and Logo wordmark invisible on navy.

## Personas
- **Homeowner in an emergency** (burst pipe, no heat) — needs instant phone line + fast booking.
- **Planner** — browses services, compares rates, books a slot ahead.

## Backlog (not built — user asked for exactly 5 pages)
- P2: Admin view of submitted requests; email/SMS notifications (e.g. Resend/Twilio); live chat.
- P2: Real map embed on Contact; per-service detail pages; seasonal promotion banner.
- Note: sample business data (phones, address, reviews, stats, team) is placeholder content for the fictional brand; forms write to the real database.
