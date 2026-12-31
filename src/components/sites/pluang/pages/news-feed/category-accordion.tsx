"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import styles from "./news-listing-page.module.css";

const CATEGORIES = [
  {
    panelId: "news-category-panel-us-stocks",
    label: "Saham AS",
    count: "5 topik",
    topics: [
      { href: "/news-feed/us-stocks/market-news", label: "Berita Pasar" },
      { href: "/news-feed/us-stocks/earnings", label: "Fundamental Perusahaan" },
      { href: "/news-feed/us-stocks/analyst-signals", label: "Ulasan Analis" },
      { href: "/news-feed/us-stocks/technical-signals", label: "Sinyal Teknikal" },
      { href: "/news-feed/us-stocks/other", label: "Lainnya" },
    ],
  },
  {
    panelId: "news-category-panel-crypto",
    label: "Crypto",
    count: "5 topik",
    topics: [
      { href: "/news-feed/crypto/market-news", label: "Berita Pasar" },
      { href: "/news-feed/crypto/earnings", label: "Fundamental Protokol" },
      { href: "/news-feed/crypto/analyst-signals", label: "Ulasan Analis" },
      { href: "/news-feed/crypto/technical-signals", label: "Sinyal Teknikal" },
      { href: "/news-feed/crypto/other", label: "Lainnya" },
    ],
  },
  {
    panelId: "news-category-panel-indonesian-stocks",
    label: "Saham Indonesia",
    count: "4 topik",
    topics: [
      { href: "/news-feed/indonesian-stocks/market-news", label: "Berita Pasar" },
      { href: "/news-feed/indonesian-stocks/earnings", label: "Fundamental Perusahaan" },
      { href: "/news-feed/indonesian-stocks/analyst-signals", label: "Ulasan Analis" },
      { href: "/news-feed/indonesian-stocks/other", label: "Lainnya" },
    ],
  },
  {
    panelId: "news-category-panel-commodities",
    label: "Komoditas",
    count: "5 topik",
    topics: [
      { href: "/news-feed/commodities/market-news", label: "Berita Pasar" },
      { href: "/news-feed/commodities/earnings", label: "Penawaran & Permintaan" },
      { href: "/news-feed/commodities/analyst-signals", label: "Ulasan Analis" },
      { href: "/news-feed/commodities/technical-signals", label: "Sinyal Teknikal" },
      { href: "/news-feed/commodities/other", label: "Lainnya" },
    ],
  },
];

/** Topics per asset class; one section is open at a time. */
export function CategoryAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <nav className={styles.accordion} aria-label="Jelajahi berdasarkan kategori">
      <h2 className={styles.accordionTitle}>Jelajahi berdasarkan kategori</h2>
      {CATEGORIES.map((category, index) => {
        const expanded = open === index;
        return (
          <div key={category.panelId} className={cn(styles.accordionSection, expanded && styles.accordionSectionOpen)}>
            <button className={styles.accordionHeader} type="button" aria-expanded={expanded} aria-controls={category.panelId} onClick={() => setOpen(expanded ? null : index)}>
              <span className={styles.accordionLabel}>{category.label}</span>
              <span className={styles.accordionCount}>{category.count}</span>
              <svg className={cn(styles.accordionChevron, expanded && styles.accordionChevronOpen)} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div className={cn(styles.accordionPanel, expanded && styles.accordionPanelOpen)} id={category.panelId}>
              <div className={styles.accordionPanelClip}>
                <div className={styles.accordionPanelPills}>
                  {category.topics.map((topic) => (
                    <PageLink key={topic.href} className={styles.accordionPill} href={topic.href}><span>{topic.label}</span></PageLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
