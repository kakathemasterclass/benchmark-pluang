import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-pluang-card.module.css";

const GRID_ITEMS = [
  {
    image: "pocketIcon1.webp",
    cardTitle: "Buat Pocket kamu sendiri",
    cardDesc: "Buat Pocket sesuai yang kamu mau dengan semua aset favorit kamu.",
  },
  {
    image: "pocketIcon2.webp",
    cardTitle: "Beragam aset pilihan",
    cardDesc: "Investasi di berbagai aset pilihan menarik, tanpa perlu repot memilih sendiri.",
  },
  {
    image: "pocketIcon3.webp",
    cardTitle: "Minimalkan tingkat risiko",
    cardDesc: "Diversifikasi investasi kamu di berbagai aset dan kurangi risiko portofolio secara keseluruhan.",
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
