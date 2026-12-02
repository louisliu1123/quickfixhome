import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import Reveal from "../components/Reveal";
import ServiceCard from "../components/ServiceCard";
import CTABanner from "../components/CTABanner";
import { FAQS, SERVICES } from "../data/content";

export default function Services() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const counts = SERVICES.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + 1;
      return acc;
    }, {});
    return [
      { key: "all", label: "All Services", count: SERVICES.length },
      ...Object.entries(counts).map(([key, count]) => ({ key, label: key, count })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const inCategory = category === "all" || s.category === category;
      if (!inCategory) return false;
      if (!q) return true;
      const haystack = [s.name, s.description, s.category, ...s.coverage].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              Service Catalog
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Every trade your home needs, under one roof.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Five core specialties, one vetted crew. Search by problem or browse the full catalog —
              every booking is backed by our 30-day workmanship warranty.
            </p>
          </Reveal>

          {/* Search + filter toolbar */}
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  data-testid="services-search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by problem — e.g. leak, AC blowing warm, drywall"
                  aria-label="Search services"
                  className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-navy outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                {categories.map((cat) => {
                  const active = category === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      data-testid={`filter-btn-${cat.key.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      onClick={() => setCategory(cat.key)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                        active
                          ? "border-navy bg-navy text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-700"
                      }`}
                    >
                      {cat.label}
                      <span className={`ml-1.5 text-xs ${active ? "text-sky-300" : "text-slate-400"}`}>
                        ({cat.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Cards */}
          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-6">
              {filtered.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={i}
                  prefix="service"
                  className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-14 text-center sm:p-20">
              <SearchX className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-4 font-jakarta text-lg font-bold text-navy">
                No services match {query ? `“${query}”` : "that filter"}.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try a different keyword — or request a custom job and describe the problem; our
                dispatchers handle 60+ repair types.
              </p>
              <button
                type="button"
                data-testid="services-filter-reset"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-glacier"
              >
                Clear search &amp; filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-100 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              Diagnostic FAQ
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Questions homeowners ask us.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="mt-10">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-jakarta text-base font-bold text-navy hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
