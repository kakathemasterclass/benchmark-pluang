import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import pluangPlusEverythingStyles from "./pluang-plus-everything.module.css";
import pluangCardHeadingStyles from "./pluang-card-heading.module.css";
import plusCardStyles from "./plus-card.module.css";

const PLUS_CARD_ITEMS: { href: string; target?: string; image: string; headingTitle: string; description: string }[] = [
  {
    href: "https://get.pluang.com/otc/",
    target: "_blank",
    image: "OTCForexIcon.webp",
    headingTitle: "OTC Forex",
    description: "Layanan OTC Forex dengan rate spesial untuk mengoptimalkan keuntungan dari aktivitas trading kamu.",
  },
  {
    href: "https://pluang.onelink.me/jTjO/5vi2ho90",
    image: "USDDepoIcon.webp",
    headingTitle: "Deposit & Tarik USD Secara Langsung",
    description: "Transaksi beli dan jual USD dengan mudah tanpa khawatir kehilangan nilai uang karena selisih kurs valas dengan bantuan dari agen Priority Service Line",
  },
];

export function PluangCardHeading() {
  return (
    <div className="body-container" id="explorePlus">
      <div className={pluangCardHeadingStyles.cardHeadingWrapper}>
        <div className={pluangCardHeadingStyles.titleContainer}>
          {"Trading  "}
          <span className={pluangCardHeadingStyles.titleBold}>made personal</span>
        </div>
        <div className={pluangCardHeadingStyles.description}>{"Nikmati layanan personal untuk berbagai kebutuhan transfer dana dan penyelesaian keluhan. "}</div>
      </div>
      <div className={pluangPlusEverythingStyles.cardsContainer}>
        <div className={plusCardStyles.plusCardItem}>
          <div className={plusCardStyles.cardContainer}>
            <PageLink href="https://pluang.onelink.me/jTjO/5vi2ho90">
              <div className={plusCardStyles.cardLink}>
                <div className={plusCardStyles.iconWrapper}>
                  <PageImage className={plusCardStyles.iconImage} file="careLineIcon.webp" width={"100%"} height={"auto"} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" fit="none" />
                </div>
                <div className={plusCardStyles.contentWrapper}>
                  <div className={plusCardStyles.headingContainer}>
                    <span className={plusCardStyles.headingTitle}>Layanan Pengguna Prioritas</span>
                    <PageImage className={plusCardStyles.arrowImage} file="arrowRightBlue.webp" width={"24px"} height={"24px"} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" fit="none" />
                  </div>
                  <span className={plusCardStyles.description}>Layanan ekslusif dengan penanganan langsung dari Priority Service Line dan jaminan respon dalam 5 menit via live chat.</span>
                  <span className={plusCardStyles.descriptionBottom}>*Tersedia pada Juni 2024</span>
                  <div className={plusCardStyles.listContainer} />
                </div>
              </div>
            </PageLink>
          </div>
        </div>
        {PLUS_CARD_ITEMS.map((item, index) => (
          <div key={index} className={plusCardStyles.plusCardItem}>
            <div className={plusCardStyles.cardContainer}>
              <PageLink href={item.href} target={item.target}>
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
