"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useSectionNav } from "../../shared/use-section-nav";
import styles from "./career-navgation.module.css";

const SECTIONS = [
  { id: "storyValue", label: "Cerita & Nilai" },
  { id: "people", label: "Tim Kami" },
  { id: "culture", label: "Budaya" },
  { id: "benefits", label: "Benefit" },
  { id: "recruitment", label: "Proses Rekrutmen" },
];
const SECTION_IDS = SECTIONS.map((section) => section.id);

export function CareerNavgation() {
  const { active, goTo } = useSectionNav(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={styles.headerWrapper}>
      <div className={cn(scrolled && styles.scrolled)}>
        <div className={styles.container}>
          <div className={styles.headerTabs}>
            <div className={styles.tabsScrollWrapper}>
              <ul className={styles.tabsList}>
                {SECTIONS.map(({ id, label }) => (
                  <li key={id}>
                    <button
                      type="button"
                      className={cn(styles.tabsItem, id === active && styles.active)}
                      aria-current={id === active ? "true" : undefined}
                      onClick={() => goTo(id)}
                    >
                      <span className={styles.tabsText}>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.searchJobWrapper}>
            <PageLink href="/career/job-list">
              <div className={styles.searchJobLink}>
                <span className={scrolled ? styles.searchJobTextScrolled : styles.searchJobTextDefault}>Cari Pekerjaan</span>
                <PageImage className={styles.searchJobIconWhite} file="arrowRightWhite.webp" width={20} height={20} alt="" />
                <PageImage className={styles.searchJobIconBlue} file="arrowRightBlue-4aa0.webp" width={20} height={20} alt="" />
              </div>
            </PageLink>
          </div>
        </div>
      </div>
    </div>
  );
}
