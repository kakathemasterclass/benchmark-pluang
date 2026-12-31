import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import proFeaturesPageStyles from "./pro-features-page.module.css";
import otherFeatureCardStyles from "../../shared/styles/other-feature-card.module.css";

const CARDS = [
  { href: "/fitur/leverage", image: "leverageFeatureIcon.webp", cardLabelLight: "Leverage" },
  { href: "/fitur/recurring", image: "recurringBuyIcon.webp", cardLabelLight: "Auto Invest" },
  { href: "/fitur/usd-yield", image: "usdYieldIcon.webp", cardLabelLight: "Yield USD" },
  { href: "/fitur/staking", image: "mr0kuylg6jw9cxqqg35_stakingIconFeature.webp", cardLabelLight: "Staking" },
  { href: "/fitur/pocket", image: "pocketFeatureIcon.webp", cardLabelLight: "Pocket" },
  { href: "/fitur/pluang-web-trading", image: "advanceCharting.webp", cardLabelLight: "Pluang Web Trading" },
];

export function ProFeaturesPage() {
  return (
    <div className={proFeaturesPageStyles.featuresWrap}>
      <section className={otherFeatureCardStyles.section}>
        <div className={otherFeatureCardStyles.titleWrap}>
          <div className={cn(otherFeatureCardStyles.title, otherFeatureCardStyles.titleLight)}>Fitur lain yang mungkin kamu juga sukai</div>
        </div>
        <div className={cn(otherFeatureCardStyles.grid, otherFeatureCardStyles.gridPro)}>
          {CARDS.map((item, index) => (
            <div key={index} className={otherFeatureCardStyles.card}>
              <PageLink href={item.href}>
                <PageImage className={otherFeatureCardStyles.cardImage} file={item.image} width={80} height={80} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                <div className={otherFeatureCardStyles.cardBody}>
                  <div className={otherFeatureCardStyles.cardInner}>
                    <span className={cn(otherFeatureCardStyles.cardLabel, otherFeatureCardStyles.cardLabelLight)}>{item.cardLabelLight}</span>
                    <span className={otherFeatureCardStyles.cardArrow}>
                      <PageImage file="arrowRightFillDark.webp" width={24} height={24} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                    </span>
                  </div>
                </div>
              </PageLink>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
