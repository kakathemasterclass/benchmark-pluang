import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./commodity-trade-card.module.css";

const TRADE_CARDS = [
  {
    image: "goldCci.webp",
    statValue: "Emas (XAUUSD)",
    statDescription: "Long atau short pada aset klasik ini dengan leverage hingga 100x.",
  },
  {
    image: "silverCci.webp",
    statValue: "Perak (XAGUSD)",
    statDescription: "Industri dan investasi menggerakkan harga perak. Trading dengan leverage hingga 20x.",
  },
  {
    image: "crudeOilCci.webp",
    statValue: "Minyak Mentah (UKOUSD)",
    statDescription: "Acuan harga minyak dunia. Buka posisi long atau short dengan leverage hingga 50x.",
  },
];

export function CommodityTradeCard() {
  return (
    <div className={cn("body-container", styles.wrapperBody)}>
      <div className={styles.container}>
        <div className={styles.statsSection}>
          <h2 className={styles.statsTitle}>Apa itu Trading Komoditas?</h2>
          <div className={styles.statsDescription}>Trading Komoditas memberikan eksposur ke pergerakan harga komoditas tanpa perlu memiliki asetnya. Kontrak ini tidak memiliki tanggal kedaluwarsa, jadi kamu bisa mempertahankan posisi selama masih memenuhi persyaratan margin.</div>
          <div className={styles.statsContainer}>
            {TRADE_CARDS.map((item, index) => (
              <div key={index} className={styles.tradeCard}>
                <PageImage className={styles.cardImage} file={item.image} width={88} height={88} alt="Fitur trading kripto Pluang - Bitcoin, Ethereum, dan lainnya" />
                <div className={styles.statItem}>
                  <div className={styles.statValue}>{item.statValue}</div>
                  <div className={styles.statDescription}>{item.statDescription}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
