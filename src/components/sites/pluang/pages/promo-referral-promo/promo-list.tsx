"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { PAGE_ASSETS, PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import { PROMOTIONS, type Promotion } from "./promotions-data";
import containerStyles from "./container-max-width.module.css";
import headingStyles from "./promo-heading.module.css";
import bannerStyles from "./promo-banner.module.css";
import styles from "./promo-tabs.module.css";
import cardStyles from "./promo-card.module.css";

const PAGE_SIZE = 10;

/** Only two of the source's tabs had promotions in them when this was captured. */
const TABS: { label: string; matches: (promotion: Promotion) => boolean }[] = [
  { label: "Semua", matches: () => true },
  { label: "Saham AS", matches: () => false },
  { label: "Aset Crypto", matches: (promotion) => promotion.crypto === true },
  { label: "Reksa Dana", matches: () => false },
  { label: "Emas", matches: () => false },
  { label: "Lainnya", matches: () => false },
];

const PAGER_ICONS = {
  "--pager-chevron": `url("${PAGE_ASSETS}/chevron-right.webp")`,
  "--pager-chevrons": `url("${PAGE_ASSETS}/chevrons-right.webp")`,
} as CSSProperties;

function PromoDate({ className, date }: { className: string; date: string }) {
  return (
    <>
      <PageImage file="promoClock.webp" width={20} height={20} fit="none" style={{ width: 20, height: 20 }} />
      <span className={className}>{date}</span>
    </>
  );
}

function PromoBanner({ promotion }: { promotion: Promotion }) {
  return (
    <div className={bannerStyles.root}>
      <PageLink className={bannerStyles.link} href={promotion.href}>
        <div className={bannerStyles.row}>
          <div className={bannerStyles.textCol}>
            <h3 className={bannerStyles.title}>{promotion.title}</h3>
            <div className={bannerStyles.dateRow}>
              <PromoDate className={bannerStyles.date} date={promotion.date} />
            </div>
            <div className={bannerStyles.description}>
              <p>{promotion.description}</p>
            </div>
          </div>
          <div className={bannerStyles.imageCol}>
            <PageImage file={promotion.image} width={583} height={283} fit="none" />
          </div>
        </div>
      </PageLink>
    </div>
  );
}

function PromoCard({ promotion }: { promotion: Promotion }) {
  return (
    <div className={cardStyles.card}>
      <PageLink className={linkStyles.link} href={promotion.href}>
        <div className={cardStyles.media}>
          <PageImage file={promotion.image} width={356} height={186} fit="none" />
        </div>
        <div className={cardStyles.titleBlock}>
          <p className={cardStyles.title}>{promotion.title}</p>
        </div>
        <div className={cardStyles.metaRow}>
          <PromoDate className={cardStyles.date} date={promotion.date} />
        </div>
      </PageLink>
    </div>
  );
}

function PagerButton({ label, target, page, pages, edge, back, onSelect }: { label: string; target: number; page: number; pages: number; edge?: boolean; back?: boolean; onSelect: (page: number) => void }) {
  const disabled = target === page || target < 1 || target > pages;
  return (
    <li>
      <button
        type="button"
        className={cn(styles.navButton, edge && styles.navButtonFirstLast, back && styles.navButtonFlipped, disabled && styles.navButtonDisabled)}
        disabled={disabled}
        aria-label={label}
        onClick={() => onSelect(target)}
      />
    </li>
  );
}

export function PromoList() {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const words = query.trim().toLowerCase();
  const results = PROMOTIONS.filter((promotion) => TABS[tab].matches(promotion) && promotion.title.toLowerCase().includes(words));
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  // Each page opens with its first promotion as the large banner.
  const [banner, ...cards] = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pager = { page, pages, onSelect: setPage };

  return (
    <>
      <div className={containerStyles.root}>
        <div className={headingStyles.headingBlock}>
          <h2 className={headingStyles.title}>Promo</h2>
          <h6 className={headingStyles.subheading}>Jangan sampai ketinggalan promo terbaru dari Pluang biar makin cuan!</h6>
        </div>
        {banner && <PromoBanner promotion={banner} />}
      </div>
      <div className={styles.row}>
        <div className={styles.tabsCol}>
          <div className={styles.feesTab}>
            <div className={styles.tabs}>
              <div className={styles.scroller}>
                <div className={styles.tabList} role="tablist" aria-label="Kategori promo">
                  {TABS.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      role="tab"
                      className={cn(styles.tab, index === tab && styles.tabSelected)}
                      aria-selected={index === tab}
                      onClick={() => {
                        setTab(index);
                        setPage(1);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.searchCol}>
          <div className={styles.searchRow}>
            <div className={styles.searchIcon}>
              <PageImage file="search-icon.webp" width={20} height={20} fit="none" />
            </div>
            <div className={styles.textField}>
              <div className={styles.inputRoot}>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Cari"
                  aria-label="Cari promo"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.resultsCol}>
        <div className={containerStyles.root}>
          <div className={styles.cardGrid}>
            {cards.map((promotion) => (
              <PromoCard key={promotion.href} promotion={promotion} />
            ))}
            {!banner && (
              <div className={styles.noResult}>
                <PageImage file="noResultFoundImage.webp" width={280} height={280} fit="none" />
                <h4 className={styles.noResultTitle}>Belum ada promo yang tersedia</h4>
                <h6 className={styles.noResultText}>Tunggu promo terbaru dari kami untuk meraih peluang mendapatkan cuan!</h6>
              </div>
            )}
          </div>
          <div className={styles.pagerRow} style={PAGER_ICONS}>
            <nav className={styles.pager} aria-label="Halaman promo">
              <ul className={styles.pagerList}>
                <PagerButton label="Go to first page" target={1} edge back {...pager} />
                <PagerButton label="Go to previous page" target={page - 1} back {...pager} />
                {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                  <li key={number}>
                    <button
                      type="button"
                      className={cn(styles.pageButton, number === page && styles.pageButtonSelected)}
                      aria-current={number === page ? "page" : undefined}
                      aria-label={`Go to page ${number}`}
                      onClick={() => setPage(number)}
                    >
                      {number}
                    </button>
                  </li>
                ))}
                <PagerButton label="Go to next page" target={page + 1} {...pager} />
                <PagerButton label="Go to last page" target={pages} edge {...pager} />
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
