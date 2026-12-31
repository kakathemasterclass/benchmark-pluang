import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-investment.module.css";

const CARDS = [
  {
    image: "why_us_stock.webp",
    alt: "access",
    cardTitle: "Pilih dari 650+ Saham AS fraksional asli",
    cardDescription: "Investasi di perusahaan ternama di dunia dan raih potensi keuntungan tertinggi. Produk saham kami di Pluang 100% asli, dan kepemilikan saham secara langsung.",
  },
  {
    image: "advanced_trading.webp",
    alt: "gurantee",
    cardTitle: "Gandakan Keuntungan",
    cardDescription: "Investasi lebih maksimal dengan fitur andal. Naikkan daya beli 4x dengan Leverage, rendah biaya.  ",
  },
  {
    image: "Earn_Dividend.webp",
    alt: "secure",
    cardTitle: "Keuntungan dari Dividen",
    cardDescription: "Terima keuntungan tambahan dari hasil kinerja perusahaan pilihanmu.",
  },
];

export function WhyInvestment() {
  return (
    <div className="body-container">
      <h2 className={styles.heading}>Kenapa Investasi Saham AS di Pluang?</h2>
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
