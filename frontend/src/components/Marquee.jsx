const ITEMS = [
  "Certified master plumbers",
  "Emergency 24/7 heating",
  "Licensed electrical contractors",
  "Precision interior finishes",
  "100% satisfaction guarantee",
];

export default function Marquee() {
  return (
    <div
      data-testid="marquee-services-ticker"
      className="relative overflow-hidden border-y border-white/10 bg-navy py-5"
    >
      <div className="flex w-max animate-marquee items-center gap-10 pr-10">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className="flex items-center gap-10" aria-hidden={i >= ITEMS.length}>
            <span className="whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.3em] text-sky-200/90">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-sky-400/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
