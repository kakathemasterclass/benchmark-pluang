import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./why-invest-section.module.css";

const POINTS = [
  {
    image: "ms6gq551u64ksde3rb_idssUspIcon1.webp",
    alt: "Mudah digunakan bagi semua investor",
    title: "Mudah digunakan bagi semua investor ",
    descriptionText: "Pengalaman trading saham Indonesia yang praktis untuk pengguna pemula dan trader aktif.",
  },
  {
    image: "invest-icon2.webp",
    alt: "Diversifikasi portofoliomu",
    title: "Diversifikasi portofoliomu ",
    descriptionText: "Dapatkan akses ke berbagai kelas aset lainnya, seperti Crypto, Saham AS, dan Emas. Semua dalam satu aplikasi.",
  },
  {
    image: "invest-icon3.webp",
    alt: "Investasi yang aman dan tepercaya",
    title: "Investasi yang aman dan tepercaya ",
    descriptionText: "Transaksi saham Indonesia di Pluang telah berizin dan diawasi oleh OJK.",
  },
];

export function WhyInvestSection() {
  return (
    <div className={cn("body-container", styles.mainContainer)}>
      <h2 className={styles.heading}>Mengapa investasi Saham Indonesia di Pluang?</h2>
      <div className={styles.container}>
        <PageImage className={styles.investImage} file="invest-image-ID.webp" width={364} height={620} />
        <div className={styles.whyInvestPoint}>
          <div>
            {POINTS.map((item, index) => (
              <div key={index} className={styles.point}>
                <div className={styles.iconArea}>
                  <PageImage file={item.image} width={88} height={88} alt={item.alt} />
                </div>
                <div className={styles.description}>
                  <div className={styles.title}>{item.title}</div>
                  <div className={styles.descriptionText}>{item.descriptionText}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
