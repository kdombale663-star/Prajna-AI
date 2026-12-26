export default function BrandMark({ light = false, size = 'md' }) {
  const boxSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textClass = light ? 'text-white' : 'text-[#0B1426]';
  return (
    <div className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <div
        className={`${boxSize} flex items-center justify-center rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#38BDF8] shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.1">
          <path d="M12 3L3 8l9 5 9-5-9-5z" strokeLinejoin="round" />
          <path d="M3 13l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 18v3" strokeLinecap="round" />
        </svg>
      </div>
      <span className={`font-display text-lg font-bold tracking-tight ${textClass}`}>
        Prajna AI
      </span>
    </div>
  );
}
