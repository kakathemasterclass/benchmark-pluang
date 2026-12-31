import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-pluang-card.module.css";

const GRID_ITEMS = [
  {
    image: "growWealthIcon.webp",
    cardTitle: "Hasilkan uang saat tidak trading",
    cardDesc: "Dapatkan yield dari Saldo USD kamu setiap hari secara pasif. Yield dihitung setiap hari dan dibayarkan pada tanggal 5 setiap bulannya.",
  },
  {
    image: "noLockIcon.webp",
    cardTitle: "Tanpa ada jangka waktu dan deposit minimum",
    cardDesc: "Mulai kembangkan Saldo USD tanpa ada jumlah setoran minimum. Tarik Saldo USD atau gunakan Saldo USD untuk berinvestasi di Saham AS kapan saja.",
  },
  {
    image: "safeSecureUSD.webp",
    cardTitle: "Saldo USD kamu aman dan terjamin",
    cardDesc: "Saldo USD kamu disimpan di Bank BMO di AS, bank yang diasuransikan oleh FDIC yang memiliki peringkat kredit AA dari Fitch Ratings dan Aa2 dari Moody's.",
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
