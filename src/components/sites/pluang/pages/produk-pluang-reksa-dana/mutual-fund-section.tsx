import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import mutualFundStyles from "./mutual-fund.module.css";
import featureSectionStyles from "../../shared/styles/feature-section.module.css";

export function MutualFundSection() {
  return (
    <div className={mutualFundStyles.featureSection}>
      <div className={featureSectionStyles.slideItem}>
        <div className={featureSectionStyles.bannerWrapper}>
          <div className={cn(featureSectionStyles.bannerContainer, featureSectionStyles.bannerContainerReverse)}>
            <div className={featureSectionStyles.leftColumn}>
              <div className={featureSectionStyles.contentWrapper}>
                <h2 className={featureSectionStyles.slideTitle}><span>{"Switching Reksa Dana "}</span>{" dengan Fleksibel"}</h2>
                <div className={featureSectionStyles.description}>Mudah switching produk Reksa Dana sesuai kebutuhan dan strategi investasi.</div>
              </div>
            </div>
            <div className={featureSectionStyles.rightColumn}>
              <div className={featureSectionStyles.bannerImageWrapper}>
                <PageImage className={featureSectionStyles.bannerImage} file="switchBanner.webp" width={100} height={100} alt="banner" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
