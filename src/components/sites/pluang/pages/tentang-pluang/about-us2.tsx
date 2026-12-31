"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./about-us.module.css";

export function AboutUs2() {
  const [closed, setClosed] = useState(false);
  return (
    <div className={cn(styles.bukaChip, closed && styles.hidden)} inert={closed}>
      <div className={styles.bukaCard}>
        <PageImage file="ReferralRewardNewGreen.webp" width={64} height={64} alt="Pendiri Pluang - tim kepemimpinan platform trading teratas" />
        <div className={styles.bukaContentBox}>
          <div className={styles.bukaContent}>
            <div className={styles.heading}>Undang teman dan dapatkan hadiahnya!</div>
            <div className={styles.description}>Undang temanmu untuk bergabung ke Pluang, dan raih hadiah bersama!</div>
          </div>
          <PageLink href="https://pluang.onelink.me/jTjO/ovjq2rmo">Pelajari Lebih Lanjut</PageLink>
        </div>
        <button type="button" className={styles.closeIcon} aria-label="Tutup" onClick={() => setClosed(true)}>
          <PageImage file="close.webp" width={12} height={12} />
        </button>
      </div>
    </div>
  );
}
