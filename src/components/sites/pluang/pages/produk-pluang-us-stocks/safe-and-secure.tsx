import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={styles.container}>
        <div className={styles.itemLeft}>
          <h2 className={styles.title}>Investasi Saham AS Aman dan Berlisensi</h2>
        </div>
        <div className={styles.itemRight}>
          <div className={styles.imageWrapper}>
            <PageImage file="usStockSecurity.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={styles.description}>Saham AS dan ETF (oleh PT PG Berjangka yang memiliki izin sebagai Perantara Pedagang Derivatif Keuangan yang diawasi oleh Otoritas Jasa Keuangan (OJK) untuk produk derivatif keuangan dengan aset dasar berupa Efek) dieksekusi melalui mekanisme PALN (Penyaluran Amanat Luar Negeri), dimana setiap amanat nasabah diteruskan ke bursa luar negeri, dan bukan CFD (Contract for Difference).</div>
          <PageLink className={styles.link} href="/keamanan" target="_blank">
            <div className={styles.learnMore}>Pelajari lebih lanjut</div>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
