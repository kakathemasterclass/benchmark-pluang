import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import pluangPlusEverythingStyles from "./pluang-plus-everything.module.css";
import pluangCardHeadingStyles from "./pluang-card-heading.module.css";
import plusCardStyles from "./plus-card.module.css";

const PLUS_CARD_ITEMS = [
  {
    href: "https://www.youtube.com/playlist?list=PLp1aD1SxjFRGqQ4VVxWVvAe8TxyzmGAWl",
    image: "tradingClubIcon.webp",
    headingTitle: "Webinar Eksklusif",
    description: "Ikut webinar eksklusif dan dapatkan informasi mendalam terkait tips & trik untuk trading serta kondisi terkini dari market. Cek berkala undangan lewat email & aplikasi Pluang untuk mengikuti Webinar",
  },
  {
    href: "https://get.pluang.com/the-forum/",
    image: "excWebinarGathIcon.webp",
    headingTitle: "Gathering Eksklusif",
    description: "Terkoneksi langsung dengan para investor, trader dan ahli keuangan melalui Gathering Eksklusif. Cek berkala undangan lewat email & aplikasi Pluang untuk mengikuti gathering",
  },
];

export function PluangCardHeading3() {
  return (
    <div className="body-container">
      <div className={pluangCardHeadingStyles.cardHeadingWrapper}>
        <div className={pluangCardHeadingStyles.titleContainer}>
          {"Trading  "}
          <span className={pluangCardHeadingStyles.titleBold}>made social</span>
        </div>
        <div className={pluangCardHeadingStyles.description}>
          {"Tingkatkan perjalanan investasi dan trading kamu bersama komunitas khusus Member Pluang Plus, "}
          <b>Traders Club.</b>
        </div>
      </div>
      <div className={pluangPlusEverythingStyles.cardsContainer}>
        {PLUS_CARD_ITEMS.map((item, index) => (
          <div key={index} className={plusCardStyles.plusCardItem}>
            <div className={plusCardStyles.cardContainer}>
              <PageLink href={item.href} target="_blank">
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
