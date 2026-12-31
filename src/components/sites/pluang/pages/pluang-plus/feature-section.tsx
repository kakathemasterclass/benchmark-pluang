import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import pluangPlusStyles from "./pluang-plus.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import featureSectionStyles from "../../shared/styles/feature-section.module.css";

export function FeatureSection() {
  return (
    <div className={featureSectionStyles.slideItem}>
      <div className={featureSectionStyles.bannerWrapper}>
        <div className={featureSectionStyles.bannerContainer}>
          <div className={featureSectionStyles.leftColumn}>
            <div className={featureSectionStyles.contentWrapper}>
              <h2 className={featureSectionStyles.slideTitle}><span>{"Perjalanan investasi & trading"}</span>{" kamu adalah prioritas kami"}</h2>
              <div className={featureSectionStyles.description}>Ini adalah komitmen kami kepada kamu, pelanggan kami yang paling terhormat.</div>
              <div className={pluangPlusStyles.buttonSection}>
                <PageLink href="/pluang-plus/faq">
                  <button className={customButtonStyles.button} type="button">Pelajari Lebih Lanjut</button>
                </PageLink>
              </div>
            </div>
          </div>
          <div className={featureSectionStyles.rightColumn}>
            <div className={featureSectionStyles.bannerImageWrapper}>
              <PageImage className={featureSectionStyles.bannerImage} file="investmentImage.webp" width={100} height={100} alt="banner" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
