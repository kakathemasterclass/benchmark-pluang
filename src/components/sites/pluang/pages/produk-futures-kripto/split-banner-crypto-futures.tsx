import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./split-banner-crypto-futures.module.css";

const SPLIT_BANNERS: { className?: string; title: string; description: string; className2: string; image: string; alt: string }[] = [
  {
    title: "Trading posisi long dan short",
    description: "Manfaatkan tren pasar yang naik (bullish) maupun turun (bearish).",
    className2: styles.imageSectionEnd,
    image: "shortLongPosition.webp",
    alt: "TRADE_POSITION_DES",
  },
  {
    className: styles.bannerReverse,
    title: "Tingkatkan trading kamu dengan leverage",
    description: "Gunakan 25x leverage untuk memperbesar potensi keuntunganmu dengan modal awal yang lebih kecil.",
    className2: styles.imageSectionStart,
    image: "boostLeverage.webp",
    alt: "BOOST_TRADING_DES",
  },
];

export function SplitBannerCryptoFutures() {
  return (
    <div className="body-container">
      {SPLIT_BANNERS.map((item, index) => (
        <div key={index} className={cn(styles.splitBanner, item.className)}>
          <div className={styles.contentSection}>
            <div className={styles.contentInner}>
              <div className={styles.title}>{item.title}</div>
              <div className={styles.description}>{item.description}</div>
            </div>
          </div>
          <div className={cn(styles.imageSection, item.className2)}>
            <PageImage file={item.image} width={500} height={500} alt={item.alt} />
          </div>
        </div>
      ))}
      <div className={styles.splitBanner}>
        <div className={styles.contentSection}>
          <div className={styles.contentInner}>
            <div className={styles.title}>Trading aman dan berlisensi</div>
            <div className={styles.description}>Trading Crypto Futures dengan aman di Pluang yang telah berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK).</div>
            <div className={styles.regulationLogo}>
              <PageImage file="cryptoPromoLogoBsc.webp" width={368} height={32} alt="SAFE_TRADING_DES" />
            </div>
          </div>
        </div>
        <div className={cn(styles.imageSection, styles.imageSectionEnd)}>
          <PageImage file="safeFuturesTrading.webp" width={500} height={500} alt="SAFE_TRADING_DES" />
        </div>
      </div>
    </div>
  );
}
