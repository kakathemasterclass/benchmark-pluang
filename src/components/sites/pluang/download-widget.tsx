"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { APP_URL, FOOTER_ID } from "./links";
import styles from "./download-widget.module.css";

/** Mobile bottom sheet; leaves when dismissed or when the footer is on screen. */
export function DownloadWidget() {
  const [closed, setClosed] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById(FOOTER_ID);
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <aside className={cn(styles.widget, (closed || atFooter) && styles.hidden)} aria-label="Download aplikasi">
      <button type="button" className={styles.close} aria-label="Tutup" onClick={() => setClosed(true)}>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M1 1l10 10M11 1L1 11" stroke="#25282b" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
      <span className={styles.handle} />
      <div className={styles.content}>
        <AssetImage file="circlePluangLogo.webp" width={54} height={54} />
        <div className={styles.text}>
          <div className={styles.title}>Trading di Pluang</div>
          <div className={styles.description}>Satu platform untuk semua pasar</div>
        </div>
        <a href={APP_URL} className={styles.download}>
          Download
        </a>
      </div>
    </aside>
  );
}
