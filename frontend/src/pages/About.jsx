import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Crosshair, HeartHandshake, Scale } from "lucide-react";
import KineticHeading from "../components/KineticHeading";
import Reveal from "../components/Reveal";
import CTABanner from "../components/CTABanner";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=srgb&fm=jpg&q=85";

const PRINCIPLES = [
  {
    icon: Scale,
    title: "Radical pricing transparency",
    text: "Flat diagnostic fees, itemized quotes and parts at list price. You approve every dollar before we spend it.",
  },
  {
    icon: Crosshair,
    title: "Surgical technical precision",
    text: "Master-level tradespeople, OEM parts and photo-documented repairs — done once, done right.",
  },
  {
    icon: HeartHandshake,
    title: "Respect for your living space",
    text: "Shoe covers, floor protection and a spotless clean-up. Your home is treated like our own.",
  },
];

const STATS = [
  { value: 14200, suffix: "+", label: "Homes restored", decimals: 0 },
  { value: 4.92, suffix: "", label: "Average customer rating", decimals: 2 },
  { value: 48, suffix: "", label: "Master technicians on staff", decimals: 0 },
  { value: 45, prefix: "< ", suffix: " min", label: "Average emergency response", decimals: 0 },
];

const TEAM = [
  {
    initials: "DW",
    name: "Dana Whitfield",
    role: "Director of Plumbing Operations",
    cert: "OR-JP-2041 · 18 yrs master plumber",
  },
  {
    initials: "MT",
    name: "Miguel Torres",
    role: "Head of Electrical Safety",
    cert: "OR-EL-8837 · 22 yrs licensed electrician",
  },
  {
    initials: "SO",
    name: "Sarah Okafor",
    role: "HVAC & Mechanical Lead",
    cert: "EPA 608 Universal · 15 yrs HVAC-R",
  },
];

function Stat({ value, prefix = "", suffix = "", label, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  const formatted = decimals
    ? display.toFixed(decimals)
    : Math.round(display).toLocaleString("en-US");

  return (
    <div ref={ref} className="text-center sm:text-left">
      <p className="font-jakarta text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
        {prefix}
        {formatted}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* Manifesto */}
      <section className="relative overflow-hidden bg-navy pb-20 pt-28 lg:pb-28 lg:pt-36">
        <div className="texture-grid-dark absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              About QuickFix Home
            </p>
          </Reveal>
          <KineticHeading
            lines={["Built on the belief that", "home repair shouldn't", "be stressful."]}
            delay={0.2}
            className="mt-6 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-300">
              For decades, hiring a tradesperson meant vague quotes, no-shows and mystery fees. We
              founded QuickFix Home in Portland to prove a service company can run on the same
              principles as great engineering: precise, transparent and accountable — from the first
              phone call to the final cleanup.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 p-2.5">
              <div className="aspect-[21/9] overflow-hidden rounded-[1.6rem]">
                <img
                  src={ABOUT_IMAGE}
                  alt="Architecturally balanced warm residential interior"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              Core Principles
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              What we stand for.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-8 transition-colors duration-300 hover:border-sky-200">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-soft text-glacier">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <Stat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              Trade Leadership
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Leadership you can verify.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Every QuickFix crew is led by trade directors who still carry their own tools — and
              whose license numbers appear on your quote.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col items-start rounded-3xl border border-slate-200/80 bg-white p-8 transition-colors duration-300 hover:border-sky-200">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy font-jakarta text-lg font-extrabold text-white">
                    {member.initials}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-sky-700">{member.role}</p>
                  <p className="mt-4 font-mono text-xs tracking-wide text-slate-500">{member.cert}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
