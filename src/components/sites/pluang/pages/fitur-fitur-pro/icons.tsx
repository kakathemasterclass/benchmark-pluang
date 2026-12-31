import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export function SplitCardActionIcon({ className, style }: IconProps) {
  return (
    <svg width="11" height="8" viewBox="0 0 11 8" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M7.73857 0C7.22013 0 6.91236 0.579392 7.20262 1.00897L8.79143 3.36036H0.63957C0.286346 3.36036 0 3.6467 0 3.99993C0 4.35315 0.286345 4.6395 0.639569 4.6395H8.8115L7.2079 6.99209C6.91616 7.42009 7.22269 8 7.74066 8C7.94576 8 8.13863 7.90242 8.26013 7.73718L10.5656 4.60155C10.8242 4.2499 10.8248 3.77118 10.5671 3.41887L8.26068 0.265005C8.13888 0.0984483 7.94492 0 7.73857 0Z" fill="#CEFE06" />
    </svg>
  );
}
