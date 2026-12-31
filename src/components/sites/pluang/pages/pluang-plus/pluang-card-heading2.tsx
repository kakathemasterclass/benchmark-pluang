import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import pluangPlusEverythingStyles from "./pluang-plus-everything.module.css";
import pluangCardHeadingStyles from "./pluang-card-heading.module.css";
import plusCardStyles from "./plus-card.module.css";

const DESCRIPTION_LINKS = [
  { href: "/fitur/usd-yield", descriptionLink: "3,38% p.a. untuk Saldo USD" },
  { href: "/fitur/idr-reward", descriptionLink: "2,50% p.a. untuk IDR Savings" },
  { href: "/fitur/staking", descriptionLink: "Hingga 11,3% APR untuk Staking" },
];

const PLUS_CARD_ITEMS = [
  {
    image: "overnightIcon.webp",
    headingTitle: "Biaya Leverage Harian Lebih Rendah",
    description: "Biaya leverage harian 0,017% (0,025% untuk pengguna reguler).",
  },
  {
    image: "betterFeesIcon.webp",
    headingTitle: "Biaya Saham AS Lebih Rendah",
    description: "Biaya transaksi untuk Saham AS 0,2% (0,3% untuk pengguna reguler).",
  },
];

export function PluangCardHeading2() {
  return (
    <div className="body-container">
      <div className={pluangCardHeadingStyles.cardHeadingWrapper}>
        <div className={pluangCardHeadingStyles.titleContainer}>
          {"Trading  "}
          <span className={pluangCardHeadingStyles.titleBold}>made optimal</span>
        </div>
        <div className={pluangCardHeadingStyles.description}>Optimalkan pengalaman trading kamu dengan yield lebih tinggi dan biaya transaksi lebih rendah.</div>
      </div>
      <div className={pluangPlusEverythingStyles.cardsContainer}>
        <div className={plusCardStyles.plusCardItem}>
          <div className={cn(plusCardStyles.cardContainer, plusCardStyles.cardContainerStatic)}>
            <div className={plusCardStyles.cardLink}>
              <div className={plusCardStyles.iconWrapper}>
                <PageImage className={plusCardStyles.iconImage} file="higherYieldIcon.webp" width={"100%"} height={"auto"} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" fit="none" />
              </div>
              <div className={plusCardStyles.contentWrapper}>
                <div className={plusCardStyles.headingContainer}>
                  <span className={plusCardStyles.headingTitle}>Yield Lebih Tinggi</span>
                </div>
                <div className={plusCardStyles.description}>
                  {DESCRIPTION_LINKS.map((item, index) => (
                    <PageLink key={index} className={plusCardStyles.descriptionLink} href={item.href}>{item.descriptionLink}</PageLink>
                  ))}
                </div>
                <div className={plusCardStyles.listContainer} />
              </div>
            </div>
          </div>
        </div>
        {PLUS_CARD_ITEMS.map((item, index) => (
          <div key={index} className={plusCardStyles.plusCardItem}>
            <div className={plusCardStyles.cardContainer}>
              <PageLink href="/biaya/us-stocks">
                <div className={plusCardStyles.cardLink}>
                  <div className={plusCardStyles.iconWrapper}>
                    <PageImage className={plusCardStyles.iconImage} file={item.image} width={"100%"} height={"auto"} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" fit="none" />
                  </div>
                  <div className={plusCardStyles.contentWrapper}>
                    <div className={plusCardStyles.headingContainer}>
                      <span className={plusCardStyles.headingTitle}>{item.headingTitle}</span>
                      <PageImage className={plusCardStyles.arrowImage} file="arrowRightBlue.webp" width={"24px"} height={"24px"} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" fit="none" />
                    </div>
                    <span className={plusCardStyles.description}>{item.description}</span>
                    <div className={plusCardStyles.listContainer} />
                  </div>
                </div>
              </PageLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
