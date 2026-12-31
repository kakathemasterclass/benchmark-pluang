import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={styles.container}>
        <div className={styles.itemLeft}>
          <h2 className={styles.title}>Investasi Emas Aman dan Berlisensi</h2>
        </div>
        <div className={styles.itemRight}>
          <div className={styles.imageWrapper}>
            <PageImage file="goldSecurity.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={styles.description}>Emas difasilitasi oleh PT Pluang Emas Sejahtera yang berlisensi dan diawasi oleh Bappebti.</div>
          <PageLink className={styles.link} href="/keamanan" target="_blank">
            <div className={styles.learnMore}>Pelajari lebih lanjut</div>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
