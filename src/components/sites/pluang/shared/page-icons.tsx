import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export function SearchInputIcon({ className, style }: IconProps) {
  return (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="24" width="24" className={className} style={style} aria-hidden="true">
      <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479 712 412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5 31.3-212.1 87.9C143.2 256.5 112 331.8 112 412c0 80.1 31.3 155.5 87.9 212.1C256.5 680.8 331.8 712 412 712c67 0 130.6-21.8 182.7-62l259.7 259.6a8.2 8.2 0 0 0 11.6 0l43.6-43.5a8.2 8.2 0 0 0 0-11.6zM570.4 570.4C528 612.7 471.8 636 412 636s-116-23.3-158.4-65.6C211.3 528 188 471.8 188 412s23.3-116.1 65.6-158.4C296 211.3 352.2 188 412 188s116.1 23.2 158.4 65.6S636 352.2 636 412s-23.3 116.1-65.6 158.4z" />
    </svg>
  );
}

export function Glyph2Icon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6">
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
        <path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2" />
      </g>
    </svg>
  );
}

export function NavPrevIcon({ className, style }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NavNextIcon({ className, style }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CardArrowIcon({ className, style }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M11.7386 7C11.2201 7 10.9124 7.57939 11.2026 8.00897L12.7914 10.3604H4.63957C4.28635 10.3604 4 10.6467 4 10.9999C4 11.3532 4.28634 11.6395 4.63957 11.6395H12.8115L11.2079 13.9921C10.9162 14.4201 11.2227 15 11.7407 15C11.9458 15 12.1386 14.9024 12.2601 14.7372L14.5656 11.6015C14.8242 11.2499 14.8248 10.7712 14.5671 10.4189L12.2607 7.26501C12.1389 7.09845 11.9449 7 11.7386 7Z" fill="currentColor" />
    </svg>
  );
}

export function HighlightIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <circle cx="10" cy="10" r="8" fill="#02F690" />
      <path fillRule="evenodd" clipRule="evenodd" d="M13.778 6.8627L8.59273 11.7157L6.222 9.49693C5.94242 9.23532 5.48922 9.23532 5.20964 9.49693C4.93012 9.75859 4.93012 10.1828 5.20964 10.4444L8.08655 13.137C8.22634 13.2677 8.40953 13.3332 8.59273 13.3332C8.77592 13.3332 8.95912 13.2677 9.09891 13.137L14.7904 7.81024C15.0699 7.54858 15.0699 7.12441 14.7904 6.86276C14.5108 6.6011 14.0575 6.6011 13.778 6.8627Z" fill="black" />
    </svg>
  );
}

export function MobileIcon({ className, style }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M11.7386 7C11.2201 7 10.9124 7.57939 11.2026 8.00897L12.7914 10.3604H4.63957C4.28635 10.3604 4 10.6467 4 10.9999C4 11.3532 4.28634 11.6395 4.63957 11.6395H12.8115L11.2079 13.9921C10.9162 14.4201 11.2227 15 11.7407 15C11.9458 15 12.1386 14.9024 12.2601 14.7372L14.5656 11.6015C14.8242 11.2499 14.8248 10.7712 14.5671 10.4189L12.2607 7.26501C12.1389 7.09845 11.9449 7 11.7386 7Z" fill="#463CFF" />
    </svg>
  );
}

export function LearnMoreIcon({ className, style }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M11.7386 7C11.2201 7 10.9124 7.57939 11.2026 8.00897L12.7914 10.3604H4.63957C4.28635 10.3604 4 10.6467 4 10.9999C4 11.3532 4.28634 11.6395 4.63957 11.6395H12.8115L11.2079 13.9921C10.9162 14.4201 11.2227 15 11.7407 15C11.9458 15 12.1386 14.9024 12.2601 14.7372L14.5656 11.6015C14.8242 11.2499 14.8248 10.7712 14.5671 10.4189L12.2607 7.26501C12.1389 7.09845 11.9449 7 11.7386 7Z" fill="#463cff" />
    </svg>
  );
}

export function LearnMoreTextIcon({ className, style }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M11.7386 7C11.2201 7 10.9124 7.57939 11.2026 8.00897L12.7914 10.3604H4.63957C4.28635 10.3604 4 10.6467 4 10.9999C4 11.3532 4.28634 11.6395 4.63957 11.6395H12.8115L11.2079 13.9921C10.9162 14.4201 11.2227 15 11.7407 15C11.9458 15 12.1386 14.9024 12.2601 14.7372L14.5656 11.6015C14.8242 11.2499 14.8248 10.7712 14.5671 10.4189L12.2607 7.26501C12.1389 7.09845 11.9449 7 11.7386 7Z" fill="#c4ff00" />
    </svg>
  );
}

export function SelectArrowIcon({ className, style }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" fill="currentColor" />
    </svg>
  );
}
