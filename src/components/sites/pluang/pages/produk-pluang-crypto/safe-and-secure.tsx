import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={styles.container}>
        <div className={styles.itemLeft}>
          <h2 className={styles.title}>Investasi Aset Crypto Aman dan Berlisensi</h2>
        </div>
        <div className={styles.itemRight}>
          <div className={styles.imageWrapper}>
            <PageImage file="cryptoSecurityIcon.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={styles.description}>Aset Crypto difasilitasi oleh PT Bumi Santosa Cemerlang yang berizin dan diawasi oleh OJK. Transaksi dicatat pada CFX dan dijamin oleh KKI.</div>
          <PageLink className={styles.link} href="/keamanan" target="_blank">
            <div className={styles.learnMore}>Pelajari lebih lanjut</div>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
