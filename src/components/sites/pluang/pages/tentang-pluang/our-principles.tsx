import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./our-principles.module.css";

const CARD_WRAPPERS = [
  { cardDescription: "Memberikan akses terjangkau ke produk investasi.", image: "affordableInvestmentIdsIcon.webp" },
  { cardDescription: "Membantu pengguna kami membuat keputusan keuangan yang tepat.", image: "informedIcon.webp" },
  { cardDescription: "Tumbuh bersama dengan investor pemula dan trader yang handal.", image: "investorTradersIcon.webp" },
  { cardDescription: "Mendorong investasi sebagai pengalaman sosial bersama dengan komunitas.", image: "engagedCommunitiesIcon.webp" },
];

const MOBILE_CARD_WRAPPERS = [
  { cardDescription: "Memberikan akses terjangkau ke produk investasi.", image: "affordableInvestmentIdsIcon.webp" },
  { cardDescription: "Membantu pengguna kami membuat keputusan keuangan yang tepat.", image: "informedIcon.webp" },
  { cardDescription: "Tumbuh bersama dengan investor pemula dan trader yang handal.", image: "investorTradersIcon.webp" },
  { cardDescription: "Mendorong investasi sebagai pengalaman sosial bersama dengan komunitas.", image: "engagedCommunitiesIcon.webp" },
];

export function OurPrinciples() {
  return (
    <div className={styles.container}>
      <div className={styles.backgroundWrapper}>
        <div className={styles.backgroundImage} style={{ backgroundImage: "url(\"/sites/pluang/pages/aboutGreenLine.webp\")" }} />
      </div>
      <div className={styles.innerContainer}>
        <div className={styles.titleWrapper}><span className={styles.title}>Prinsip Kami</span></div>
      </div>
      <div className={cn("body-container", styles.wraper)}>
        <div className={styles.desktopGrid}>
          {CARD_WRAPPERS.map((item, index) => (
            <div key={index} className={styles.cardWrapper}>
              <div className={styles.card}>
                <div className={styles.cardContent}>
                  <span className={styles.cardDescription}>{item.cardDescription}</span>
                </div>
                <div className={styles.cardImageWrapper}>
                  <PageImage className={styles.cardImage} file={item.image} width={180} height={180} alt={item.cardDescription} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.mobileScrollContainer}>
        <div className={styles.mobileScrollWrapper}>
          {MOBILE_CARD_WRAPPERS.map((item, index) => (
            <div key={index} className={styles.mobileCardWrapper}>
              <div className={styles.mobileCard}>
                <div className={styles.cardContent}>
                  <span className={styles.cardDescription}>{item.cardDescription}</span>
                </div>
                <div className={styles.cardImageWrapper}>
                  <PageImage className={styles.cardImage} file={item.image} width={180} height={180} alt={item.cardDescription} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
