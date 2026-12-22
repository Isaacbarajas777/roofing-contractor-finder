export function RoofEmblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="15" fill="#0A58E6" />
      <path d="M10.5 31.5 32 13.8l21.5 17.7" fill="none" stroke="#FFFFFF" strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29.6" cy="38.2" r="11.2" fill="#0A58E6" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M37.8 46.4 47.6 56.2" fill="none" stroke="#FFFFFF" strokeWidth="5.6" strokeLinecap="round" />
      <path d="m24.4 38.3 3.7 3.7 6.9-7.4" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Brand lockup: blue roof + magnifier badge beside the uppercase wordmark. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const main = tone === "dark" ? "text-white" : "text-navy";
  const accent = tone === "dark" ? "text-[#7FB0FF]" : "text-accent";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <RoofEmblem className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="flex flex-col leading-none">
        <span className={`text-[12.5px] font-bold uppercase tracking-[0.03em] sm:text-[14px] ${main}`}>Roofing Contractor</span>
        <span className={`mt-[3px] text-[12.5px] font-bold uppercase tracking-[0.03em] sm:text-[14px] ${accent}`}>Finder</span>
      </span>
    </span>
  );
}
