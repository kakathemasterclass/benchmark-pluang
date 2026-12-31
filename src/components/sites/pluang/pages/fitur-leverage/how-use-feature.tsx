import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/how-use-feature.module.css";

const STEP_CARDS = [
  {
    stepNumber: "1",
    title: "Temukan saham leverage dengan mengaktifkan filter “Leverage” di halaman Eksplor.",
    image: "usLeverageImage1.webp",
  },
  {
    stepNumber: "2",
    title: "Ketuk “Beli” di halaman detail aset, lalu pilih leverage yang kamu mau di halaman pembelian.",
    image: "usLeverageImage2.webp",
  },
  { stepNumber: "3", title: "Masukkan jumlah saham yang ingin kamu beli, mulai dari 0,1 saham.", image: "usLeverageImage3.webp" },
  {
    stepNumber: "4",
    title: "Selesaikan transaksi untuk mendapatkan eksposur 2x atau 4x pada saham leverage!",
    image: "usLeverageImage4.webp",
  },
];

export function HowUseFeature() {
  return (
    <div>
      <div className={styles.cardContainer}>
        <div className={cn("title-4", styles.stepTitle)}>Cara menggunakan Leverage</div>
        <div className={styles.stepCardWrapper} style={{ backgroundColor: "#57A8E5" }}>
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
