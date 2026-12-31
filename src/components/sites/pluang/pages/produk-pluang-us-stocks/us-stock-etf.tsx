import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./us-stock-etf.module.css";

export function UsStockEtf() {
  return (
    <div className={styles.container}>
      <div className={styles.blackBg}>
        <div className={styles.leftContent}>
          <h2 className={styles.title}>Pertama di Indonesia, 24-Hour trading Saham AS dan ETF</h2>
          <PageLink href="/fitur/24-hour-market">Cek Selengkapnya</PageLink>
        </div>
        <div className={styles.rightContent}>
          <PageImage file="etfUsStockImage.webp" width={400} height={400} alt="Trading saham AS di Pluang - Apple, Tesla, Google" />
        </div>
        <div className={styles.rightContentMobile}>
          <PageImage file="etfUsStockImageTrans.webp" width={400} height={400} alt="Trading saham AS di Pluang - Apple, Tesla, Google" />
        </div>
      </div>
    </div>
  );
}
