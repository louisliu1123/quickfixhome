export default function Logo({ dark = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
        <rect x="2" y="2" width="44" height="44" rx="12" fill={dark ? "#FFFFFF" : "#0A142F"} />
        <circle cx="23" cy="21" r="10" fill="none" stroke="#7DD3FC" strokeWidth="4" />
        <path d="M28 27 L35 36" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="23" cy="21" r="3" fill={dark ? "#0A142F" : "#F8FAFC"} />
      </svg>
      <span className={`font-jakarta text-lg font-extrabold tracking-tight ${dark ? "text-white" : "text-navy"}`}>
        QuickFix <span className="text-glacier">Home</span>
      </span>
    </span>
  );
}
