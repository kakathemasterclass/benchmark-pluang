import { PageImage } from "../../shared/page-image";
import styles from "./why-options-card.module.css";

const FEATURE_ITEMS = [
  {
    image: "earnMrkt.webp",
    featureTitle: "Fleksibel di berbagai kondisi market",
    featureDescription: "Gunakan strategi options untuk mendapatkan keuntungan, baik saat market naik atau turun. ",
  },
  {
    image: "emplifyReturns.webp",
    featureTitle: "Keuntungan lebih besar",
    featureDescription: "Options adalah produk dengan leverage, yang memungkinkan kamu mengendalikan posisi lebih besar dengan modal lebih kecil.",
  },
  {
    image: "optionlLoss.webp",
    featureTitle: "Potensi kerugian terbatas",
    featureDescription: "Dalam Options Trading, potensi kerugianmu terbatas pada premi yang dibayarkan, terlepas dari pergerakan harga saham.",
  },
];

const STAT_ITEMS = [
  { statValue: "478%", statDescription: "peningkatan perdagangan options secara global dalam satu dekade terakhir." },
  { statValue: "100+ miliar", statDescription: "kontrak options diperdagangkan di seluruh dunia pada tahun 2023." },
  { statValue: "14.6+ juta", statDescription: "kontrak options diperdagangkan di AS setiap harinya pada tahun 2023." },
];

export function WhyOptionsCard() {
  return (
    <div className="body-container">
      <div className={styles.container}>
        <div className={styles.sectionWrapper}>
          <div className={styles.leftColumn}>
            <div className={styles.titleDesktop}>Apa itu Opsi (Options)?</div>
            <div className={styles.subtitle}>Options adalah kontrak yang memberikan kamu hak, namun bukan kewajiban, untuk membeli atau menjual aset pada harga yang telah ditetapkan sebelum waktu tertentu.</div>
            <div className={styles.featuresWrapper}>
              {FEATURE_ITEMS.map((item, index) => (
                <div key={index} className={styles.featureItem}>
                  <div className={styles.featureIconWrapper}>
                    <PageImage className={styles.featureIcon} file={item.image} width={60} height={60} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div className={styles.featureContent}>
                    <div className={styles.featureTitle}>{item.featureTitle}</div>
                    <div className={styles.featureDescription}>{item.featureDescription}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.rightColumn}>
            <div className={styles.imageWrapper}>
              <PageImage className={styles.mainImage} file="optnsMobileFram.webp" width={432} height={546} alt="Platform Pluang - investasi kripto, saham, dan emas" />
            </div>
          </div>
        </div>
        <div className={styles.statsSection}>
          <div className={styles.statsTitle}>Pada tahun 2023, nilai nosional option saham AS yang diperdagangkan di bursa telah melebihi $500 triliun.</div>
          <div className={styles.statsContainer}>
            {STAT_ITEMS.map((item, index) => (
              <div key={index} className={styles.statItem}>
                <div className={styles.statValue}>{item.statValue}</div>
                <div className={styles.statDescription}>{item.statDescription}</div>
              </div>
            ))}
          </div>
          <div className={styles.sourceText}>Sumber: NASDAQ, Blockchain Capital, FIA, CBOE Investor Relations</div>
        </div>
      </div>
    </div>
  );
}
