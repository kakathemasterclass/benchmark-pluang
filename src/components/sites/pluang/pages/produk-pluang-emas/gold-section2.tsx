import { PageImage } from "../../shared/page-image";
import { GoldCalculator } from "./gold-calculator";
import { GoldPriceChart } from "./gold-price-chart";
import goldStyles from "./gold.module.css";
import styles from "./gold-graph.module.css";

export function GoldSection2() {
  return (
    <div className={goldStyles.goldGraphContainer}>
      <div className="body-container">
        <div className={styles.headerContainer}>
          <PageImage className={styles.goldIcon} file="assetGold.webp" width={40} height={40} alt="" />
          <h2 className={styles.priceTitle}>Harga Emas</h2>
        </div>
        <div className={styles.chartSection}>
          <GoldPriceChart />
        </div>
        <GoldCalculator />
      </div>
    </div>
  );
}
