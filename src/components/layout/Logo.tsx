import { cx } from "@/lib/utils";

/**
 * Brand mark. To use the owner's own logo image instead, drop the file into
 * /public/logo.png and render <img src="/logo.png" /> in place of this SVG.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cx("shrink-0", className)} role="img" aria-label="Aman Jan Sewa logo">
      <defs>
        <linearGradient id="sp-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f4d8c" />
          <stop offset="1" stopColor="#0a1f44" />
        </linearGradient>
        <clipPath id="sp-clip">
          <rect x="2" y="2" width="60" height="60" rx="16" />
        </clipPath>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#sp-navy)" />
      <g clipPath="url(#sp-clip)">
        <rect x="2" y="2" width="60" height="7" fill="#f97316" />
        <rect x="2" y="55" width="60" height="7" fill="#059669" />
      </g>
      <rect x="19" y="15" width="20" height="32" rx="4" fill="none" stroke="#ffffff" strokeWidth="2.6" />
      <circle cx="29" cy="41" r="1.7" fill="#ffffff" />
      <path d="M24 24.5h10M24 30h6" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      <circle cx="45" cy="45" r="9.5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
      <path d="M40.5 45l3 3 6-6.5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
