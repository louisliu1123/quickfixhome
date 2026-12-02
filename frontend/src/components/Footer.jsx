import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Logo from "./Logo";
import { COMPANY, SERVICES } from "../data/content";

const SOCIALS = [
  { id: "instagram", icon: Instagram, label: "Instagram" },
  { id: "linkedin", icon: Linkedin, label: "LinkedIn" },
  { id: "x", icon: Twitter, label: "X (Twitter)" },
  { id: "facebook", icon: Facebook, label: "Facebook" },
];

export default function Footer() {
  return (
    <footer data-testid="footer-main" className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Licensed, insured home maintenance and repair — dispatched on time, priced upfront,
              and guaranteed in writing. Your home, our priority.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ id, icon: Icon, label }) => (
                <a
                  key={id}
                  href="#"
                  data-testid={`footer-social-${id}`}
                  aria-label={label}
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors duration-300 hover:border-sky-400 hover:bg-white/10 hover:text-sky-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/services", label: "Services" },
                { to: "/request-service", label: "Request a Service" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-sky-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={`/request-service?service=${s.id}`} className="transition-colors hover:text-sky-300">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                  data-testid="footer-phone-link"
                  className="flex items-start gap-3 transition-colors hover:text-sky-300"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  data-testid="footer-email-link"
                  className="flex items-start gap-3 transition-colors hover:text-sky-300"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                {COMPANY.address}
              </li>
              <li className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-400">
                24/7 emergency dispatch:{" "}
                <span className="font-semibold text-white">{COMPANY.emergencyPhone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="font-mono tracking-wide">{COMPANY.license}</p>
        </div>
      </div>
    </footer>
  );
}
