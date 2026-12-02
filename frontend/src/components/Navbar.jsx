import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { COMPANY } from "../data/content";
import { EASE } from "./Reveal";

const LINKS = [
  { to: "/", label: "Home", id: "home" },
  { to: "/services", label: "Services", id: "services" },
  { to: "/request-service", label: "Request a Service", id: "request-service" },
  { to: "/about", label: "About Us", id: "about" },
  { to: "/contact", label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      <header
        data-testid="navbar-main"
        className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" data-testid="brand-logo-link" aria-label="QuickFix Home — home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <Link
                key={link.id}
                to={link.to}
                data-testid={`nav-link-${link.id}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive(link.to)
                    ? "bg-glacier-soft text-sky-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 lg:inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-emerald-700">Live Dispatch: Active</span>
            </span>
            <Link
              to="/request-service"
              data-testid="nav-cta-request-service"
              className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-glacier sm:inline-flex"
            >
              Request a Service
            </Link>
            <button
              type="button"
              data-testid="mobile-menu-trigger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-navy transition-colors hover:bg-slate-100 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy md:hidden"
          >
            <div className="texture-grid-dark absolute inset-0" aria-hidden="true" />
            <div className="relative flex h-20 items-center justify-between px-5">
              <Logo dark />
              <button
                type="button"
                data-testid="mobile-menu-close"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="relative flex flex-1 flex-col justify-center gap-1 px-8">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.08 + i * 0.07 }}
                >
                  <Link
                    to={link.to}
                    data-testid={`mobile-nav-link-${link.id}`}
                    className={`block border-b border-white/10 py-4 font-jakarta text-3xl font-extrabold tracking-tight transition-colors ${
                      isActive(link.to) ? "text-sky-300" : "text-white hover:text-sky-300"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
              className="relative px-8 pb-10"
            >
              <a
                href={`tel:${COMPANY.emergencyPhone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-sky-300" />
                24/7 Emergency — {COMPANY.emergencyPhone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
