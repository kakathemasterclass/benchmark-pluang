"use client";

import type { ReactNode } from "react";

interface ClickThroughProps {
  /** Selector of the rows or cards that act as one big link. */
  area: string;
  /** Selector of the link inside each of them. */
  link: string;
  children: ReactNode;
}

/** Lets a click anywhere on a row follow the row's own link. Keyboard users get the link itself. */
export function ClickThrough({ area, link, children }: ClickThroughProps) {
  return (
    <div
      style={{ display: "contents" }}
      onClick={(event) => {
        const target = event.target as Element;
        if (target.closest("a, button")) return;
        target.closest(area)?.querySelector<HTMLAnchorElement>(link)?.click();
      }}
    >
      {children}
    </div>
  );
}
