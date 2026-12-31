import { PageImage } from "../../shared/page-image";
import styles from "./option-call-put-card.module.css";

const CARD_WRAPPERS = [
  {
    cardTitle: "Call Options",
    cardDescription: "Saat harga saham naik, kamu dapat menghasilkan profit lebih banyak dari saham biasa.",
    image: "callOptnIcon.webp",
  },
  { cardTitle: "Put Options", cardDescription: "Saat harga saham turun, kamu tetap bisa mendapatkan profit.", image: "putOptnIcon.webp" },
];

export function OptionCallPutCard() {
  return (
    <div className="body-container">
      <div className={styles.contentSection}>
        <div className={styles.leftContent}>
          <div className={styles.title}>
            {"Dengan Options Trading, selalu ada peluang untuk "}
            <span>mendapat profit di segala pergerakan market.</span>
          </div>
        </div>
        <div className={styles.rightContent}>
          <div className={styles.cardsContainer}>
            {CARD_WRAPPERS.map((item, index) => (
              <div key={index} className={styles.cardWrapper}>
                <div className={styles.card}>
                  <div className={styles.cardContent}>
                    <div className={styles.cardTitle}>{item.cardTitle}</div>
                    <div className={styles.cardDescription}>{item.cardDescription}</div>
                  </div>
                  <div className={styles.cardImageWrapper}>
                    <PageImage className={styles.cardImage} file={item.image} width={160} height={160} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
