import type { CSSProperties } from "react";
import styles from "../../shared/styles/what-is-card.module.css";

export function WhatIsCard() {
  return (
    <section className={styles.card} style={{ "--title-width": "37.5%", "--content-width": "62.5%" } as CSSProperties}>
      <div className={styles.cardTitleWrap}>
        <div className={styles.cardTitle} style={{ color: "#000" }}>Apa itu Auto Invest?</div>
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardDescription} style={{ color: "#000" }}>Auto Invest adalah fitur yang membantu kamu mempraktikkan metode dollar-cost averaging, di mana sejumlah uang diinvestasikan secara rutin terlepas dari apakah harga di pasar sedang naik atau turun. Ini membantu kamu menerapkan kebiasaan berinvestasi secara teratur, dan juga mengurangi risiko membeli aset pada waktu yang salah. Secara rata-rata, dollar-cost averaging memastikan kamu membeli lebih banyak saham saat harga pasar sedang rendah.</div>
      </div>
    </section>
  );
}
