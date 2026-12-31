import type { CSSProperties } from "react";
import styles from "../../shared/styles/what-is-card.module.css";

export function WhatIsCard() {
  return (
    <section className={styles.card} style={{ "--title-width": "37.5%", "--content-width": "62.5%" } as CSSProperties}>
      <div className={styles.cardTitleWrap}>
        <div className={styles.cardTitle} style={{ color: "#000" }}>Apa itu Pocket?</div>
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardDescription} style={{ color: "#000" }}>Pocket adalah produk investasi modern yang membantu kamu membangun portofolio berbiaya rendah dan terdiversifikasi. Setiap Pocket adalah sekumpulan aset yang mencerminkan suatu strategi, ide, atau tema. Dengan Pocket, kamu bisa berinvestasi di beberapa aset secara sekaligus. Pilih dari koleksi aset pilihan kami berdasarkan suatu tema atau buat koleksi aset kamu sendiri dengan Pocket.</div>
      </div>
    </section>
  );
}
