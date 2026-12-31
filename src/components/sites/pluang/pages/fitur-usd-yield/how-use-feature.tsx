import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/how-use-feature.module.css";

const STEP_CARDS = [
  { stepNumber: "1", title: "Kamu perlu menyelesaikan Verifikasi Saham AS terlebih dahulu.", image: "yieldUpdated1Id.webp" },
  { stepNumber: "2", title: "Buka halaman Saldo, lalu klik banner Yield Saldo USD.", image: "yieldImageID2New.webp" },
  {
    stepNumber: "3",
    title: "Centang “Saya menyetujui Syarat dan Ketentuan Yield Saldo USD Pluang”, lalu klik tombol “Aktifkan”.",
    image: "yieldImageID3.webp",
  },
  { stepNumber: "4", title: "Selamat, kamu akan mulai mendapatkan Yield Saldo USD setiap harinya!", image: "yieldUpdated2Id.webp" },
];

export function HowUseFeature() {
  return (
    <div>
      <div className={styles.cardContainer}>
        <div className={cn("title-4", styles.stepTitle)}>Cara mendapatkan Yield USD</div>
        <div className={styles.stepCardWrapper} style={{ backgroundColor: "#5BB39C" }}>
          <div className={styles.stepContainer}>
            {STEP_CARDS.map((item, index) => (
              <div key={index} className={styles.stepCard}>
                <div className={styles.cardImageBox}>
                  <div className={styles.stepNumber}>{item.stepNumber}</div>
                  <div className={cn("body-text-2", styles.title)}>{item.title}</div>
                  <PageImage className={styles.stepImage} file={item.image} width={215} height={300} alt="Kartu fitur investasi Pluang" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
