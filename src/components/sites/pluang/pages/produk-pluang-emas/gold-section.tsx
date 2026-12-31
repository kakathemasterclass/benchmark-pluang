import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import goldStyles from "./gold.module.css";
import featureSectionStyles from "../../shared/styles/feature-section.module.css";

const SLIDE_ITEMS: { className?: string; slideTitleText: string; span: string; description: string; image: string }[] = [
  {
    slideTitleText: "Mudah Miliki Emas dengan ",
    span: "Cicilan",
    description: "Tidak perlu modal besar. Mulai investasi sekarang dengan proses cepat, angsuran hingga 36 bulan.",
    image: "goldLoanBanner.webp",
  },
  {
    className: featureSectionStyles.bannerContainerReverse,
    slideTitleText: "Invest Emas secara Otomatis dengan ",
    span: "Auto Invest",
    description: "Investasi Emas dengan mudah melalui fitur Auto Invest. Atur pembelian Emas secara otomatis untuk menumbuhkan kekayaan kamu.",
    image: "goldAutoInvestImage.webp",
  },
];

export function GoldSection() {
  return (
    <div className={goldStyles.featureSection}>
      <div className={featureSectionStyles.slideItem}>
        <div className={cn(featureSectionStyles.bannerWrapper, featureSectionStyles.bannerWrapperBorderNone)}>
          <div className={cn(featureSectionStyles.bannerContainer, featureSectionStyles.bannerContainerReverse)}>
            <div className={featureSectionStyles.leftColumn}>
              <div className={featureSectionStyles.contentWrapper}>
                <h2 className={featureSectionStyles.slideTitle}><span>Tarik</span>{" Emas Fisik Kapan Saja"}</h2>
                <div className={featureSectionStyles.description}>Saldo emas di Pluang dapat ditebus dalam bentuk emas fisik. Tarik emas ANTAM kapan saja, dimulai dari 1 gram.</div>
                <div className={featureSectionStyles.linkWrapper}>
                  <PageLink href="/biaya/gold">
                    {"Lihat biaya penarikan  "}
                    <PageImage file="rightArrowPurple.webp" width={12} height={12} alt="rightArrow" />
                  </PageLink>
                </div>
              </div>
            </div>
            <div className={featureSectionStyles.rightColumn}>
              <div className={featureSectionStyles.bannerImageWrapper}>
                <PageImage className={featureSectionStyles.bannerImage} file="goldRedeemBanner.webp" width={100} height={100} alt="banner" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {SLIDE_ITEMS.map((item, index) => (
        <div key={index} className={featureSectionStyles.slideItem}>
          <div className={cn(featureSectionStyles.bannerWrapper, featureSectionStyles.bannerWrapperBorderNone)}>
            <div className={cn(featureSectionStyles.bannerContainer, item.className)}>
              <div className={featureSectionStyles.leftColumn}>
                <div className={featureSectionStyles.contentWrapper}>
                  <h2 className={featureSectionStyles.slideTitle}>{item.slideTitleText}<span>{item.span}</span></h2>
                  <div className={featureSectionStyles.description}>{item.description}</div>
                </div>
              </div>
              <div className={featureSectionStyles.rightColumn}>
                <div className={featureSectionStyles.bannerImageWrapper}>
                  <PageImage className={featureSectionStyles.bannerImage} file={item.image} width={100} height={100} alt="banner" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
