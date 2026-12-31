"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { DIGESTS, type Digest } from "./digests-data";
import { CtaIcon, Selected2Icon, SelectedIcon } from "./icons";
import chipStyles from "./chip.module.css";
import dividerStyles from "./divider.module.css";
import styles from "./daily-digest-page.module.css";
import sentimentStyles from "./sentiment-pills.module.css";
import paginationStyles from "./pagination.module.css";

const PAGE_SIZE = 5;
const PAGES = Math.ceil(DIGESTS.length / PAGE_SIZE);
const [TODAY] = DIGESTS;

function DigestMeta({ digest }: { digest: Digest }) {
  return (
    <div className={styles.meta}>
      <span className={cn(chipStyles.chip, chipStyles.chipLabel)}>Daily Digest</span>
      <time className={styles.timestamp} dateTime={digest.dateTime}>{digest.timestamp}</time>
    </div>
  );
}

function Sentiments({ digest, className }: { digest: Digest; className: string }) {
  return (
    <div className={className}>
      {digest.sentiments.map(({ symbol, change }) => (
        <span key={symbol} className={cn(chipStyles.chip, chipStyles.chipLabel)}>
          <span className={change < 0 ? sentimentStyles.changeNegative : sentimentStyles.changePositive}>
            {`${symbol}  ${change > 0 ? "+" : ""}${change.toLocaleString("id-ID")}%`}
          </span>
        </span>
      ))}
    </div>
  );
}

function Summaries({ digest }: { digest: Digest }) {
  return (
    <div className={styles.description}>
      {digest.summaries.map((summary) => (
        <span key={summary} className={styles.descriptionList}>{summary}</span>
      ))}
    </div>
  );
}

function ArrowButton({ label, disabled, flipped, onClick, children }: { label: string; disabled: boolean; flipped?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      className={cn(paginationStyles.paginationItem, paginationStyles.iconButton, disabled && paginationStyles.disabled)}
      disabled={disabled}
      aria-label={label}
      onClick={onClick}
    >
      <div style={flipped ? { transform: "rotate(180deg)" } : undefined}>{children}</div>
    </button>
  );
}

export function DigestList() {
  const [page, setPage] = useState(1);
  const list = useRef<HTMLElement>(null);
  const digests = DIGESTS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).filter((digest) => digest !== TODAY);

  function open(next: number) {
    setPage(next);
    list.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className={styles.main}>
      <h1 className={styles.pageHeading}>Daily Digest: Rangkuman Pasar Hari Ini</h1>
      <section className={styles.section}>
        <div className={styles.todayBody}>
          <div className={styles.cardDigest}>
            <div className={styles.content}>
              <DigestMeta digest={TODAY} />
              <div className={styles.digestContent}>
                <PageLink href={`/daily-digest/${TODAY.date}`}>
                  <h2 className={styles.title}>{TODAY.title}</h2>
                </PageLink>
                <Sentiments digest={TODAY} className={styles.chipSentiment} />
                <Summaries digest={TODAY} />
              </div>
            </div>
          </div>
          <PageLink className={styles.cta} href={`/daily-digest/${TODAY.date}`}>
            <span>Baca Selengkapnya</span>
            <div className={styles.ctaIcon}><CtaIcon style={{ display: "block" }} /></div>
          </PageLink>
        </div>
      </section>
      <div className={dividerStyles.divider} />
      <section ref={list} className={styles.section} style={{ scrollMarginTop: 96 }}>
        <h2 className={styles.sectionTitle}>Digest Sebelumnya</h2>
        <div className={styles.digestList}>
          {digests.map((digest) => (
            <div key={digest.date} className={styles.cardDigest}>
              <div className={styles.content}>
                <DigestMeta digest={digest} />
                <PageLink className={styles.digestContent} href={`/daily-digest/${digest.date}`}>
                  <h3 className={styles.title}>{digest.title}</h3>
                  <Sentiments digest={digest} className={styles.assetsTicker} />
                  <Summaries digest={digest} />
                </PageLink>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className={styles.paginationWrapper}>
        <div className={cn(paginationStyles.pagination, styles.paginationList)}>
          <ArrowButton label="First page" disabled={page === 1} flipped onClick={() => open(1)}><Selected2Icon style={{ display: "block" }} /></ArrowButton>
          <ArrowButton label="Previous page" disabled={page === 1} flipped onClick={() => open(page - 1)}><SelectedIcon style={{ display: "block" }} /></ArrowButton>
          {Array.from({ length: PAGES }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              className={cn(paginationStyles.paginationItem, number === page && paginationStyles.selected)}
              aria-label={`Page ${number}`}
              aria-current={number === page ? "page" : undefined}
              onClick={() => open(number)}
            >
              {number}
            </button>
          ))}
          <ArrowButton label="Next page" disabled={page === PAGES} onClick={() => open(page + 1)}><SelectedIcon style={{ display: "block" }} /></ArrowButton>
          <ArrowButton label="Last page" disabled={page === PAGES} onClick={() => open(PAGES)}><Selected2Icon style={{ display: "block" }} /></ArrowButton>
        </div>
      </div>
    </div>
  );
}
