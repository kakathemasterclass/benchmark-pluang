import { PageImage } from "../../shared/page-image";
import { ComparisonTableDesktop } from "./comparison-table-desktop";
import { ComparisonTableMobile } from "./comparison-table-mobile";
import styles from "./comparison-table.module.css";

export function ComparisonTable() {
  return (
    <div className="body-container">
      <div className={styles.headerContainer}>
        <h2 className={styles.heading}>Bandingkan Reksa Dana</h2>
        <PageImage file="pluangGrowLogo.webp" width={120} height={38} alt="Pluang Grow" />
      </div>
      <div className={styles.mobile}>
        <ComparisonTableMobile />
      </div>
      <div className={styles.desktop}>
        <ComparisonTableDesktop />
      </div>
      <div className={styles.footerText}>*Keuntungan berdasarkan periode 1 bulan terakhir (keuntungan masa lalu tidak menjamin kinerja masa depan)</div>
      <div className={styles.footerSubText}>Terakhir diperbarui 10 Januari 2022</div>
    </div>
  );
}
