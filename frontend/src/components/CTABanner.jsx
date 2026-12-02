import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Reveal from "./Reveal";
import { COMPANY } from "../data/content";

export default function CTABanner() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy">
            <div className="texture-grid-dark absolute inset-0" aria-hidden="true" />
            <div
              className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-glacier/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 p-10 sm:p-14 lg:flex-row lg:items-center lg:p-20">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
                  Ready in minutes
                </p>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Ready when your home needs us.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-300">
                  Book a licensed technician online in under two minutes — or reach a live dispatcher
                  any hour, any day.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  to="/request-service"
                  data-testid="banner-request-service-button"
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-4 font-semibold text-white transition-colors duration-300 hover:bg-sky-400"
                >
                  Request a Service
                </Link>
                <a
                  href={`tel:${COMPANY.emergencyPhone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition-colors duration-300 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  {COMPANY.emergencyPhone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
