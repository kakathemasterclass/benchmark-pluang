import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-investment.module.css";

const CARDS = [
  {
    image: "minimalInvestIcon.webp",
    alt: "minimal_investment",
    cardTitle: "Modal Rendah",
    cardDescription: "Investasi cukup dengan modal Rp100.000.",
  },
  {
    image: "balanceIcon.webp",
    alt: "balance",
    cardTitle: "Portofolio Seimbang",
    cardDescription: "Dapatkan keuntungan dari beragam portofolio kelolaan manajer investasi tepercaya.",
  },
  {
    image: "highLiquidityIcon.webp",
    alt: "high_liquidity",
    cardTitle: "Likuiditas Tinggi",
    cardDescription: "Reksa Dana dapat dibeli dan dijual setiap hari kerja kapan saja.",
  },
];

export function WhyInvestment() {
  return (
    <div className="body-container">
      <h2 className={styles.heading}>Kenapa investasi reksa dana di Pluang?</h2>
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
