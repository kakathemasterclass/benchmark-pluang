import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "../../shared/styles/other-feature-card.module.css";

const CARDS = [
  { href: "/fitur/recurring", image: "recurringBuyIcon.webp", cardLabelDark: "Auto Invest" },
  { href: "/fitur/leverage", image: "leverageFeatureIcon.webp", cardLabelDark: "Leverage" },
  { href: "/fitur/pocket", image: "pocketFeatureIcon.webp", cardLabelDark: "Pocket" },
  { href: "/fitur/idr-reward", image: "idrYieldIcon.webp", cardLabelDark: "Reward IDR" },
];

export function OtherFeatureCard() {
  return (
    <section className={styles.section}>
      <div className={styles.titleWrap}>
        <div className={cn(styles.title, styles.titleDark)}>Fitur lain yang mungkin kamu juga sukai</div>
      </div>
      <div className={cn(styles.grid, styles.gridDefault)}>
        {CARDS.map((item, index) => (
          <div key={index} className={styles.card}>
            <PageLink href={item.href}>
              <PageImage className={styles.cardImage} file={item.image} width={80} height={80} alt="Platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.cardBody}>
                <div className={styles.cardInner}>
                  <span className={cn(styles.cardLabel, styles.cardLabelDark)}>{item.cardLabelDark}</span>
                  <span className={styles.cardArrow}>
                    <PageImage file="arrowRightFill.webp" width={24} height={24} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </span>
                </div>
              </div>
            </PageLink>
          </div>
        ))}
      </div>
    </section>
  );
}
