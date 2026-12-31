import type { CSSProperties } from "react";
import styles from "../../shared/styles/what-is-card.module.css";

export function WhatIsCard() {
  return (
    <section className={styles.card} style={{ "--title-width": "33.33333333333333%", "--content-width": "66.66666666666666%" } as CSSProperties}>
      <div className={styles.cardTitleWrap}>
        <div className={styles.cardTitle} style={{ color: "var(--color-common-white)" }}>Apa itu Pro Features?</div>
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardDescription} style={{ color: "var(--color-common-white)" }}>{"Rasakan pengalaman trading profesional dengan fitur trading dan interface terbaru kami. Nikmati berbagai fitur unggulan, seperti Advanced Order, Web Trading yang ditingkatkan, Watchlist & Screeners yang bisa disesuaikan, serta Order Book Crypto untuk memaksimalkan pengalaman trading kamu."}</div>
      </div>
    </section>
  );
}
