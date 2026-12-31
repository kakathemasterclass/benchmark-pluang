import { cn } from "@/lib/utils";
import { Glyph3Icon, Glyph4Icon, Glyph5Icon } from "./icons";
import styles from "./why-usdt-yield.module.css";

export function WhyUsdtYield() {
  return (
    <section className={styles.section}>
      <div className={cn("body-container", styles.grid)}>
        <div className={styles.card}>
          <span className={styles.icon}><Glyph3Icon style={{ display: "block" }} /></span>
          <div className={styles.title}>Manfaatkan USDT saat tidak trading</div>
          <div className={styles.description}>Dapatkan reward harian bahkan saat kamu sedang tidak trading. Reward USDT akan dibayarkan setiap bulan.</div>
        </div>
        <div className={styles.card}>
          <span className={styles.icon}><Glyph4Icon style={{ display: "block" }} /></span>
          <div className={styles.title}>Mulai dari 1 USDT</div>
          <div className={styles.description}>Atur jumlah setor yang sesuai untukmu, lalu tambah kapan pun kamu mau.</div>
        </div>
        <div className={styles.card}>
          <span className={styles.icon}><Glyph5Icon style={{ display: "block" }} /></span>
          <div className={styles.title}>Raih reward tanpa batas</div>
          <div className={styles.description}>Setor lebih banyak USDT untuk mendapatkan lebih banyak reward, tanpa batas maksimum.</div>
        </div>
      </div>
    </section>
  );
}
