import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/how-use-feature.module.css";

const STEP_CARDS = [
  {
    stepNumber: "1",
    title: "Ketuk “Auto Invest” di bagian Fitur pada halaman Akun atau halaman detail aset.",
    image: "useAutoInvestId1.webp",
  },
  { stepNumber: "2", title: "Ketuk “Buat Jadwal Auto Invest” dan pilih aset yang ingin diinvestasikan.", image: "useAutoInvestId2.webp" },
  { stepNumber: "3", title: "Isi dan sesuaikan plan kamu.", image: "useAutoInvestId3.webp" },
  {
    stepNumber: "4",
    title: "Konfirmasi plan kamu. Investasi akan dieksekusi secara teratur dan otomatis.",
    image: "useAutoInvestId4.webp",
  },
];

export function HowUseFeature() {
  return (
    <div>
      <div className={styles.cardContainer}>
        <div className={cn("title-4", styles.stepTitle)}>Cara menggunakan Auto Invest</div>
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
