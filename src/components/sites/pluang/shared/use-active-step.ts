"use client";

import { useEffect, useState } from "react";

/**
 * Active tab or step. With `every`, moves on by itself and restarts the timer after a click.
 * `held` stops the timer, for sections that pause on hover.
 */
export function useActiveStep(count: number, every?: number, held = false) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!every || held) return;
    const timer = window.setTimeout(() => setActive((active + 1) % count), every);
    return () => window.clearTimeout(timer);
  }, [active, count, every, held]);

  return [active, setActive] as const;
}
