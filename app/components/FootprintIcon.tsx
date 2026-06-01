export default function FootprintIcon({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 48 72" className={`h-14 w-9 text-sand-deep ${flip ? "scale-x-[-1]" : ""} ${className}`} fill="currentColor" aria-hidden>
      <ellipse cx="24" cy="14" rx="9" ry="11" opacity="0.9" />
      <ellipse cx="12" cy="32" rx="5" ry="7" opacity="0.75" />
      <ellipse cx="36" cy="32" rx="5" ry="7" opacity="0.75" />
      <ellipse cx="8" cy="48" rx="4" ry="6" opacity="0.65" />
      <ellipse cx="40" cy="48" rx="4" ry="6" opacity="0.65" />
      <path d="M18 58 Q24 68 30 58 L28 72 H20 Z" opacity="0.85" />
    </svg>
  );
}
