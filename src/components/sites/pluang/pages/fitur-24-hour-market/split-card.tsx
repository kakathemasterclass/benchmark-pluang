import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./split-card.module.css";

const SPLIT_BANNERS: { className?: string; title: string; description: string; className2: string; image: string; alt: string }[] = [
  {
    title: "Trading Saham AS dan ETF kapan saja",
    description: "Trading kapan pun kamu mau tanpa perlu menunggu pasar modal AS buka di malam hari!",
    className2: styles.imageSectionEnd,
    image: "etfCircle.webp",
    alt: "ETF_ANYTIME_DESCRIPTION",
  },
  {
    className: styles.bannerReverse,
    title: "Responsif terhadap kabar global",
    description: "Earnings, headlines, dan kabar penting bisa datang kapan pun. Dengan 24-Hour Market, kamu bisa trading secara real time tepat saat ada momen penting.",
    className2: styles.imageSectionStart,
    image: "etfTrade.webp",
    alt: "GLOBAL_NEWS_DESCRIPTION",
  },
  {
    title: "Trading lebih fleksibel",
    description: "Atur strategi entry dan exit kapan pun yang kamu mau. Take profit, cut loss, atau buat order beli dan jual sebelum pasar modal buka—semuanya sesuai keinginanmu.",
    className2: styles.imageSectionEnd,
    image: "etfMareket.webp",
    alt: "BETTER_TRADING_DESCRIPTION",
  },
];

export function SplitCard() {
  return (
    <div className={styles.futuresWrapper}>
      <div className={styles.cardContainer}>
        <div className={styles.futuresTitle}>
          <div className={styles.title}>Apa itu 24-Hour Market?</div>
          <div className={styles.description}>Kamu bisa trading Saham AS dan ETF 24 jam dalam sehari, dari Senin 07:00 WIB hingga Sabtu 07:00 WIB — mulai dari jam pasar modal buka di hari Senin hingga tutup di Sabtu pagi.</div>
        </div>
        <div className={styles.centerAlign}>
          <PageImage file="marketLightmode.webp" width={600} height={386} alt="Platform Pluang - investasi kripto, saham, dan emas" />
        </div>
        <div>
          {SPLIT_BANNERS.map((item, index) => (
            <div key={index} className={cn(styles.splitBanner, item.className)}>
              <div className={styles.contentSection}>
                <div className={styles.contentInner}>
                  <div className={cn("title-5", styles.title)}>{item.title}</div>
                  <div className={styles.description}>{item.description}</div>
                </div>
              </div>
              <div className={cn(styles.imageSection, item.className2)}>
                <PageImage file={item.image} width={500} height={500} alt={item.alt} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
