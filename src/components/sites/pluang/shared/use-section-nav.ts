"use client";

import { useEffect, useState } from "react";

/** Section menus: which section is on screen, and a smooth scroll to one. `ids` must be a constant. */
export function useSectionNav(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((element) => element !== null);
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        const topmost = [...visible].sort((a, b) => a[1] - b[1])[0]?.[0];
        const passed = sections.findLast((section) => section.offsetTop <= window.scrollY + 100)?.id;
        const next = topmost ?? passed;
        if (next) setActive(next);
      },
      { threshold: 0.4, rootMargin: "-120px 0px 0px 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  function goTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  }

  return { active, goTo };
}
