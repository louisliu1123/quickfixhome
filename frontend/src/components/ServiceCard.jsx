import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";

export default function ServiceCard({ service, index = 0, prefix = "service", className = "" }) {
  return (
    <Reveal delay={index * 0.07} className={`h-full ${className}`}>
      <article
        data-testid={`${prefix}-card-${service.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-sky-950/10"
      >
        <div className="relative h-52 shrink-0 overflow-hidden sm:h-56">
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full border border-sky-100 bg-white/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-sky-700 backdrop-blur">
            {service.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <h3 className="text-xl font-bold tracking-tight">{service.name}</h3>
          <p className="text-sm leading-relaxed text-slate-600">{service.description}</p>
          <ul className="mt-1 grid gap-2">
            {service.coverage.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-glacier" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div>
              <p className="font-jakarta text-sm font-bold text-navy">{service.rate}</p>
              <p className="text-xs text-slate-500">{service.turnaround}</p>
            </div>
            <Link
              to={`/request-service?service=${service.id}`}
              data-testid={`book-service-btn-${service.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-glacier"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
