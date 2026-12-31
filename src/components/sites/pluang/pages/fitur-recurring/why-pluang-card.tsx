import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-pluang-card.module.css";

const GRID_ITEMS = [
  {
    image: "recurringBuyIcon.webp",
    cardTitle: "Investasi secara teratur dengan mudah",
    cardDesc: "Investasi di aset favorit kamu tanpa repot, kami yang akan melakukannya secara otomatis.",
  },
  {
    image: "merketTimeIcon.webp",
    cardTitle: "Hindari waktu pasar yang buruk",
    cardDesc: "Tak perlu lagi pusing memikirkan waktu yang pas, cukup berinvestasi secara rutin di semua kondisi pasar.",
  },
  {
    image: "wealthTimeIcon.webp",
    cardTitle: "Bangun kekayaan secara stabil",
    cardDesc: "Biarkan portofolio kamu tumbuh secara konsisten tanpa membutuhkan usaha ekstra.",
  },
];

export function WhyPluangCard() {
  return (
    <div className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {GRID_ITEMS.map((item, index) => (
            <div key={index} className={styles.gridItem}>
              <div className={styles.cardWrap}>
                <div className={styles.card}>
                  <div className={styles.cardMedia}>
                    <PageImage file={item.image} width={80} height={80} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={cn("title-5", styles.cardTitle)}>{item.cardTitle}</span>
                    <span className={cn("body-text-2", styles.cardDesc)}>{item.cardDesc}</span>
                  </div>
                </div>
              </div>
              <div className={styles.tileWrap}>
                <div className={styles.tile}>
                  <div className={styles.tileImage}>
                    <PageImage file={item.image} width={48} height={48} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div className={styles.tileContent}>
                    <span className={cn("title-5", styles.tileTitle)}>{item.cardTitle}</span>
                    <span className={cn("body-text-2", styles.tileDesc)}>{item.cardDesc}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
