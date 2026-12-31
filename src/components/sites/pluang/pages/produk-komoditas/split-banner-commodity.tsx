import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./split-banner-commodity.module.css";

const SPLIT_BANNERS: { className?: string; title: string; description: string; className2: string; image: string; alt: string }[] = [
  {
    title: "Trading di segala kondisi pasar",
    description: "Buka posisi long untuk ambil kesempatan dari kenaikan harga, atau short untuk saat harga turun.",
    className2: styles.imageSectionEnd,
    image: "marketCciStep.webp",
    alt: "MARKET_DIRECTION_DES",
  },
  {
    className: styles.bannerReverse,
    title: "Trading Komoditas dengan leverage hingga 100x",
    description: "Akses eksposur yang lebih besar dengan margin lebih kecil tanpa perlu menutup posisi sebelum berganti hari.",
    className2: styles.imageSectionStart,
    image: "leverageCciStep.webp",
    alt: "COMMODITY_LEVERAGE_DES",
  },
  {
    title: "Akses komoditas global dari satu platform",
    description: "Trading emas, perak, dan minyak mentah langsung di Pluang.",
    className2: styles.imageSectionEnd,
    image: "biggestCciStep.webp",
    alt: "BIGGEST_ASSET_CLASS_DES",
  },
];

export function SplitBannerCommodity() {
  return (
    <div className={cn("body-container", styles.wrapperBody)}>
      {SPLIT_BANNERS.map((item, index) => (
        <div key={index} className={cn(styles.splitBanner, item.className)}>
          <div className={styles.contentSection}>
            <div className={styles.contentInner}>
              <h2 className={styles.title}>{item.title}</h2>
              <div className={styles.description}>{item.description}</div>
            </div>
          </div>
          <div className={cn(styles.imageSection, item.className2)}>
            <PageImage file={item.image} width={500} height={500} alt={item.alt} />
          </div>
        </div>
      ))}
    </div>
  );
}
