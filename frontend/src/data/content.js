import {
  BadgeDollarSign,
  Clock,
  ShieldCheck,
  Award,
} from "lucide-react";

export const COMPANY = {
  name: "QuickFix Home",
  tagline: "Your Home, Our Priority.",
  phone: "+1 (800) 555-0199",
  emergencyPhone: "+1 (800) 555-0111",
  email: "dispatch@quickfixhome.com",
  address: "2140 Meridian Avenue, Suite 4, Portland, OR 97205",
  license: "OR CCB #204518 · Licensed · Bonded · Insured",
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 8:00 PM" },
    { days: "Saturday", time: "8:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Emergency dispatch only" },
  ],
};

export const SERVICES = [
  {
    id: "plumbing",
    name: "Plumbing Repairs",
    category: "Plumbing",
    image:
      "https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Master technician conducting diagnostic plumbing pipe repair",
    description:
      "From burst pipes to stubborn drains, our master plumbers diagnose fast and repair to code — with the leak located before the first wrench turns.",
    coverage: ["Leak detection & pipe repair", "Water heater service", "Fixture & faucet replacement", "Drain & sewer clearing"],
    turnaround: "Same-day dispatch",
    rate: "From $89 diagnostic",
  },
  {
    id: "electrical",
    name: "Electrical Services",
    category: "Electrical",
    image:
      "https://images.pexels.com/photos/35290675/pexels-photo-35290675.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Certified technician inspecting domestic electrical systems",
    description:
      "Licensed electrical contractors for everything from flickering lights to full panel upgrades — permits, inspections and safety checks included.",
    coverage: ["Panel upgrades & rewiring", "Outlet & switch repair", "Lighting installation", "Safety inspections"],
    turnaround: "Next-day dispatch",
    rate: "From $79 diagnostic",
  },
  {
    id: "hvac",
    name: "Air Conditioning and Heating",
    category: "HVAC / Heating",
    image:
      "https://images.pexels.com/photos/7859953/pexels-photo-7859953.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Precision boiler and HVAC climate control calibration",
    description:
      "Furnaces, heat pumps and AC units tuned, repaired and replaced by EPA-certified technicians — 24/7 emergency heating response in winter.",
    coverage: ["AC repair & recharge", "Furnace & heat pump service", "Ductwork & thermostat upgrades", "Seasonal tune-ups"],
    turnaround: "24/7 emergency line",
    rate: "From $99 diagnostic",
  },
  {
    id: "painting",
    name: "Painting",
    category: "Painting",
    image:
      "https://images.unsplash.com/photo-1693985120993-e9b203ce7631?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Professional interior wall painting with a flawless roller finish",
    description:
      "Interior and exterior painting with flawless line work, premium low-VOC paints and full furniture protection — finished on schedule, spotless after.",
    coverage: ["Interior & exterior painting", "Drywall patch & repair", "Trim, doors & cabinetry", "Color consultation"],
    turnaround: "Scheduled within 3 days",
    rate: "From $350 per room",
  },
  {
    id: "general-maintenance",
    name: "General Home Maintenance",
    category: "General Maintenance",
    image:
      "https://images.unsplash.com/photo-1676210134050-6f12c6898395?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Specialist executing comprehensive residential fixture maintenance",
    description:
      "The honey-do list, handled. One vetted technician for door alignments, caulking, shelving, gutter clearing and the hundred small fixes a home needs.",
    coverage: ["Handyman odd jobs", "Seasonal home check-ups", "Caulking, sealing & weatherproofing", "Fixture & hardware installs"],
    turnaround: "Next-day dispatch",
    rate: "From $65 per hour",
  },
];

export const REVIEWS = [
  {
    name: "Marcus T.",
    location: "Pearl District, Portland",
    service: "Emergency pipe burst — fixed in 42 mins",
    quote:
      "Water was pouring through the kitchen ceiling at 6 AM. QuickFix had a tech at my door in under 40 minutes and the repair was done before lunch. Unreal.",
  },
  {
    name: "Priya S.",
    location: "Laurelhurst, Portland",
    service: "AC repair & tune-up",
    quote:
      "The tech texted me a photo of the failed capacitor before replacing it, and the final price matched the estimate to the dollar. Finally a company that doesn't play games.",
  },
  {
    name: "Daniel & Ruth K.",
    location: "Sellwood, Portland",
    service: "Whole-home interior repaint",
    quote:
      "Three rooms, flawless lines, zero drips on the floors. They covered everything — you'd never know a crew had been there, except the walls look brand new.",
  },
  {
    name: "Elena V.",
    location: "Beaverton, OR",
    service: "Panel upgrade & rewiring",
    quote:
      "Professional from quote to cleanup. They pulled the permit, handled the inspector and walked me through every step. Worth every penny.",
  },
];

export const FAQS = [
  {
    q: "Are your technicians licensed and insured?",
    a: "Yes. Every QuickFix technician is background-checked, trade-licensed and fully insured for residential work in Oregon and Washington. License numbers are printed on every quote.",
  },
  {
    q: "How fast can you respond to an emergency?",
    a: "Our 24/7 emergency dispatch line targets a 60-minute on-site response across the Portland metro — our current average is under 45 minutes.",
  },
  {
    q: "Do you charge before diagnosing the problem?",
    a: "No surprises. You pay a flat diagnostic fee ($89 or less depending on the trade), and we quote every repair upfront before any work begins.",
  },
  {
    q: "What if the problem comes back?",
    a: "Every repair carries our 30-day workmanship warranty. If it fails again, we return and make it right at no charge.",
  },
  {
    q: "Do you supply parts, or do I need to buy them?",
    a: "Our vans carry common OEM parts for most repairs. If something special is required, we procure it at list price with zero markup.",
  },
];

export const STANDARDS = [
  {
    icon: BadgeDollarSign,
    title: "Upfront transparent pricing",
    text: "Every quote approved by you before a single tool comes out of the van. No surprise invoices, ever.",
  },
  {
    icon: ShieldCheck,
    title: "Vetted & insured pros",
    text: "Background-checked, licensed tradespeople from the top 3% of applicants — fully insured on every job.",
  },
  {
    icon: Clock,
    title: "Real-time updates",
    text: "Follow your technician from dispatch to doorstep with live ETAs and photo confirmations.",
  },
  {
    icon: Award,
    title: "30-day workmanship warranty",
    text: "If our repair fails within 30 days, we come back and make it right at no charge.",
  },
];

export const getServiceById = (id) => SERVICES.find((s) => s.id === id);
