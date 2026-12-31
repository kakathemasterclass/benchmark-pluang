import type { CSSProperties } from "react";
import styles from "../../shared/styles/what-is-card.module.css";

export function WhatIsCard() {
  return (
    <section className={styles.card} style={{ "--title-width": "37.5%", "--content-width": "62.5%" } as CSSProperties}>
      <div className={styles.cardTitleWrap}>
        <div className={styles.cardTitle} style={{ color: "#000" }}>Apa itu Leverage?</div>
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardDescription} style={{ color: "#000" }}>Leverage adalah fitur di mana kamu bisa melipatgandakan daya belimu sehingga memungkinkan kamu membeli lebih banyak saham favoritmu. Namun, meskipun Leverage bisa memaksimalkan keuntungan ketika pegerakan saham sesuai ekspetasimu, Leverage juga meningkatkan tingkat risiko pasar karena kerugian bisa semakin besar.</div>
      </div>
    </section>
  );
}
