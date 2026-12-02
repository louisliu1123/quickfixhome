import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock, ShieldCheck, Star } from "lucide-react";
import KineticHeading from "../components/KineticHeading";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import ServiceCard from "../components/ServiceCard";
import CTABanner from "../components/CTABanner";
import { SERVICES, REVIEWS, STANDARDS } from "../data/content";
import { EASE } from "../components/Reveal";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1564078516393-cf04bd966897?crop=entropy&cs=srgb&fm=jpg&q=85";

const TRUST_ITEMS = [
  { icon: Star, text: "4.9/5 from 3,800+ homes" },
  { icon: Clock, text: "60-min emergency response" },
  { icon: ShieldCheck, text: "Certified & insured technicians" },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  return (
    <>
      {/* Kinetic hero */}
      <section ref={heroRef} className="relative overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div className="texture-grid absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-sky-100 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-glacier" />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-sky-700">
                  24/7 licensed home services
                </span>
              </motion.div>

              <KineticHeading
                lines={["Your Home,", "Our Priority."]}
                data-testid="hero-main-heading"
                className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              />

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl"
              >
                From a dripping faucet to a full panel upgrade, QuickFix Home sends licensed,
                insured master technicians to your door — on time, with upfront pricing and a
                30-day workmanship warranty.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  to="/request-service"
                  data-testid="hero-cta-request-button"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 font-semibold text-white transition-colors duration-300 hover:bg-glacier"
                >
                  Request a Service
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/services"
                  data-testid="hero-cta-services-button"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-navy transition-colors duration-300 hover:border-sky-500 hover:text-sky-700"
                >
                  Explore All Services
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
              >
                {TRUST_ITEMS.map(({ icon: Icon, text }) => (
                  <span key={text} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <Icon className="h-4 w-4 text-glacier" />
                    {text}
                  </span>
                ))}
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
                className="relative"
              >
                <motion.div
                  style={{ y: imgY }}
                  className="relative rounded-[2rem] border border-slate-200/80 bg-white p-2.5 shadow-xl shadow-sky-950/5"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-[1.6rem]">
                    <img
                      src={HERO_IMAGE}
                      alt="Modern pristine living space protected by QuickFix Home craftsmanship"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.85 }}
                  className="absolute -bottom-7 left-4 flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:-left-6"
                >
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy">Master Tech Dispatched</p>
                    <p className="font-mono text-[11px] font-semibold tracking-widest text-sky-700">
                      14 MIN ETA — EMERGENCY LINE
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Popular services */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
                Popular Services
              </p>
              <h2 className="mt-3 max-w-lg text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                The repairs homeowners call for most.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors duration-300 hover:border-sky-500 hover:text-sky-700"
              >
                View all services
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div
            data-testid="popular-services-grid"
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.slice(0, 3).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} prefix="popular-service" />
            ))}
          </div>
        </div>
      </section>

      {/* The QuickFix Standard */}
      <section className="border-y border-slate-100 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              The QuickFix Standard
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Four promises on every single job.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 transition-colors duration-300 hover:border-sky-200 hover:bg-glacier-soft">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-glacier shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section data-testid="customer-reviews-section" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              Verified Customer Reviews
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Neighbors who stopped worrying about their home.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.name} delay={i * 0.07} className="h-full">
                <figure className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-jakarta text-xs font-bold text-white">
                      {review.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-navy">{review.name}</p>
                      <p className="truncate text-xs text-slate-500">{review.location}</p>
                    </div>
                  </figcaption>
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-glacier-soft px-3 py-1 text-[11px] font-semibold text-sky-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {review.service}
                  </span>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
