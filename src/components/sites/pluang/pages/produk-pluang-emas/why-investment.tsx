import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-investment.module.css";

const CARDS = [
  {
    image: "goldUsp1.webp",
    alt: "wealth",
    cardTitle: "Jaga Nilai Aset",
    cardDescription: "Pertahankan kekayaan jangka panjang kamu dengan berinvestasi di aset yang paling stabil.",
  },
  {
    image: "goldUsp2.webp",
    alt: "safity",
    cardTitle: "Miliki Brankas Digital",
    cardDescription: "Penyimpanan Emas digital, praktis, dan terlindungi dengan akses terbatas.",
  },
  {
    image: "goldUsp3.webp",
    alt: "compliance",
    cardTitle: "Sesuai Syariah",
    cardDescription: "Emas di Pluang bersertifikasi Majelis Ulama Indonesia (MUI).",
  },
];

export function WhyInvestment() {
  return (
    <div className="body-container">
      <h2 className={styles.heading}>Kenapa Investasi Emas di Pluang?</h2>
      <div className={styles.cardsSection}>
        {CARDS.map((item, index) => (
          <div key={index} className={styles.card}>
            <PageImage className={styles.cardMedia} file={item.image} width={120} height={120} alt={item.alt} />
            <div className={styles.cardContent}>
              <div className={styles.cardTitle}>{item.cardTitle}</div>
              <div className={styles.cardDescription}>{item.cardDescription}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
