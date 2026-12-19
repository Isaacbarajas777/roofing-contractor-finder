export function RoofEmblem({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="10" fill="#1E293B" />
      <path d="M8 21.5 20 11l12 10.5" fill="none" stroke="#C85A32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 21v9.5h16V21" fill="none" stroke="#FAFAF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.5 19.2 20 14.4l5.5 4.8" fill="none" stroke="#FAFAF8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <rect x="17.6" y="24.5" width="4.8" height="6" rx="0.8" fill="#C85A32" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <RoofEmblem />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-ink sm:text-base">Roofing Contractor</span>
        <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Finder</span>
      </span>
    </span>
  );
}
