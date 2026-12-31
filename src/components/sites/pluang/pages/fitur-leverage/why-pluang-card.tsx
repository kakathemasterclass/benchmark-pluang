import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-pluang-card.module.css";

const GRID_ITEMS = [
  {
    image: "amplifyIcon.webp",
    cardTitle: "Maksimalkan keuntungan",
    cardDesc: "Tingkatkan daya beli dan perbesar posisi untuk maksimalkan potensi keuntungan.",
  },
  {
    image: "accessIcon.webp",
    cardTitle: "Akses ke 650+ saham dan ETF dengan leverage",
    cardDesc: "Optimalkan trading kamu melalui investasi di berbagai Saham AS.",
  },
  {
    image: "noHiddenIcon.webp",
    cardTitle: "Bebas dari biaya tambahan",
    cardDesc: "Biaya harian hanya berlaku untuk posisi leverage yang terbuka setelah pasar ditutup.",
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
