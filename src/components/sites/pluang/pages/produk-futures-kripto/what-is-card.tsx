import type { CSSProperties } from "react";
import styles from "../../shared/styles/what-is-card.module.css";

export function WhatIsCard() {
  return (
    <section className={styles.card} style={{ "--title-width": "37.5%", "--content-width": "62.5%" } as CSSProperties}>
      <div className={styles.cardTitleWrap}>
        <div className={styles.cardTitle} style={{ color: "#fff" }}>Apa itu Crypto Futures?</div>
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardDescription} style={{ color: "#fff" }}>Crypto Futures adalah kontrak yang memungkinkan kamu untuk berspekulasi pada harga crypto yang akan datang tanpa perlu memiliki aset acuannya. Di Pluang, kamu bisa trading kontrak perpetual yang tidak memiliki tanggal kedaluwarsa!</div>
      </div>
    </section>
  );
}
