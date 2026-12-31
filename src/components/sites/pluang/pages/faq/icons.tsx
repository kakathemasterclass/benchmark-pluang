import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export function GlyphIcon({ className, style }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M20 20l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function ChevronIcon({ className, style }: IconProps) {
  return (
    <svg width="5" height="10" viewBox="0 0 5 10" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M0.150727 9.2866C-0.0498722 9.069 -0.0502273 8.73398 0.149911 8.51596L3.62078 4.73499L0.149876 0.954049C-0.0502808 0.736013 -0.049919 0.400958 0.150708 0.183354C0.374253 -0.0591068 0.756422 -0.0614243 0.98289 0.178308L4.76847 4.18562C5.05974 4.49395 5.05974 4.97602 4.76847 5.28435L0.982892 9.29166C0.756427 9.53139 0.374259 9.52906 0.150727 9.2866Z" fill="currentColor" />
    </svg>
  );
}
