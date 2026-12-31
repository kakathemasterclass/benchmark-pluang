"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import usStockLandingPageStyles from "./us-stock-landing-page.module.css";
import tradingFeaturesSectionStyles from "../../shared/styles/trading-features-section.module.css";

const FEATURES = [
  {
    slideTitle: "Pocket",
    description: "Investasi dalam beberapa Saham AS dalam satu transaksi. Pilih dari 10+ Pocket yang dikurasi atau buat Pocket-mu sendiri! ",
    image: "pocketUsStockStock.webp",
  },
  {
    slideTitle: "Investasi Rutin",
    description: "Investasi rutin dengan Dollar-Cost Averaging (DCA). Atur investasi Saham AS secara otomatis sesuai kebutuhanmu.",
    image: "recurringBuyUsStock.webp",
  },
];

export function UsStockLandingPage2() {
  const [active, setActive] = useActiveStep(FEATURES.length);

  return (
    <div className={usStockLandingPageStyles.proTradersSection}>
      <h2 className={tradingFeaturesSectionStyles.title}>{"Dirancang untuk "}<span style={{ color: "#1A796E" }}>Investor</span></h2>
      <div className={tradingFeaturesSectionStyles.featuresWrapper}>
        <div className={tradingFeaturesSectionStyles.tabsContainer}>
          <div className={tradingFeaturesSectionStyles.tabsWrapper}>
            {FEATURES.map((item, index) => (
              <button key={item.slideTitle} className={cn(tradingFeaturesSectionStyles.tab, index === active && tradingFeaturesSectionStyles.tabActive)} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{item.slideTitle}</button>
            ))}
          </div>
        </div>
        <div className={tradingFeaturesSectionStyles.slidesContainer}>
          {FEATURES.map((item, index) => (
            <div key={item.slideTitle} className={cn(tradingFeaturesSectionStyles.slideWrapper, index === active ? tradingFeaturesSectionStyles.slideActive : tradingFeaturesSectionStyles.slideInactive)} inert={index !== active}>
              <div className={tradingFeaturesSectionStyles.slideItem}>
                <div className={tradingFeaturesSectionStyles.bannerWrapper}>
                  <div className={cn(tradingFeaturesSectionStyles.bannerContainer, tradingFeaturesSectionStyles.bannerContainerReverse)}>
                    <div className={tradingFeaturesSectionStyles.leftColumn}>
                      <div className={tradingFeaturesSectionStyles.contentWrapper}>
                        <div className={tradingFeaturesSectionStyles.slideTitle}>{item.slideTitle}</div>
                        <div className={tradingFeaturesSectionStyles.description}>{item.description}</div>
                      </div>
                    </div>
                    <div className={tradingFeaturesSectionStyles.rightColumn}>
                      <div className={tradingFeaturesSectionStyles.bannerImageWrapper}>
                        <PageImage className={tradingFeaturesSectionStyles.bannerImage} file={item.image} width={100} height={100} alt="banner" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
