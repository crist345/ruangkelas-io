export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#FFC531" />
      <path d="M10 7v18" stroke="#0A1332" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 11h11M14 16h11M14 21h7" stroke="#0A1332" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`font-display text-[1.2rem] font-semibold tracking-tight ${
          tone === 'dark' ? 'text-white' : 'text-navy-950'
        }`}
      >
        RuangKelas<span className={tone === 'dark' ? 'text-navy-300' : 'text-navy-500'}>.io</span>
      </span>
    </span>
  );
}
