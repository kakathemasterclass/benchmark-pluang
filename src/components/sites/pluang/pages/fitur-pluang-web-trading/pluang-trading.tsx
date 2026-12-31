import { PageImage } from "../../shared/page-image";
import styles from "./pluang-trading.module.css";

const WHY_TRADING_CARD_WRAPS = [
  {
    image: "toolsFree.webp",
    whyTradingCardTitle: "Trading secara optimal dengan TradingView",
    whyTradingCardDescription: "Tidak perlu bergonta-ganti platform untuk analisis dan trading. Dapatkan akses ke beberapa indikator per chart, order book, dan layout hingga 8 chart.",
  },
  {
    image: "ScreenComfort.webp",
    whyTradingCardTitle: "Monitor aset dan portofolio di layar yang lebih besar",
    whyTradingCardDescription: "Buat beberapa watchlist dan screener, pantau portofolio kamu, dan dapatkan notifikasi pengingat harga, semuanya di satu tempat.",
  },
  {
    image: "advanceCharting.webp",
    whyTradingCardTitle: "Chart trading dan fitur pro lengkap",
    whyTradingCardDescription: "Nikmati akses penuh ke fitur trading dari TradingView dan dashboard trader dari Pluang tanpa biaya tambahan.",
  },
];

export function PluangTrading() {
  return (
    <section className={styles.whyTrading}>
      <div className={styles.whyTradingInner}>
        <div className={styles.whyTradingGrid}>
          {WHY_TRADING_CARD_WRAPS.map((item, index) => (
            <div key={index} className={styles.whyTradingCardWrap}>
              <div className={styles.whyTradingCard}>
                <div className={styles.whyTradingCardImage}>
                  <PageImage file={item.image} width={80} height={80} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                </div>
                <div className={styles.whyTradingCardTitle}>{item.whyTradingCardTitle}</div>
                <div className={styles.whyTradingCardDescription}>{item.whyTradingCardDescription}</div>
              </div>
              <div className={styles.whyTradingTile}>
                <div className={styles.whyTradingTileImage}>
                  <PageImage file={item.image} width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                </div>
                <div className={styles.whyTradingTileContent}>
                  <div className={styles.whyTradingTileTitle}>{item.whyTradingCardTitle}</div>
                  <div className={styles.whyTradingTileDescription}>{item.whyTradingCardDescription}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
