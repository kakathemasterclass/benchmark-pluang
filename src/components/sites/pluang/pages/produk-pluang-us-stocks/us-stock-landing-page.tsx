"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import usStockLandingPageStyles from "./us-stock-landing-page.module.css";
import tradingFeaturesSectionStyles from "../../shared/styles/trading-features-section.module.css";

const FEATURES = [
  {
    slideTitle: "Leverage",
    description: "Tingkatkan daya beli untuk maksimalkan keuntungan dengan Leverage 2x pada 100+ Saham AS.",
    image: "traderLeverageStock.webp",
  },
  {
    slideTitle: "Advanced Order",
    description: "Kelola risiko dan manfaatkan peluang dengan Limit Order, Stop Order, Stop Limit Order, Stop Loss, dan Take Profit.",
    image: "traderAdvanceOrderStock.webp",
  },
  {
    slideTitle: "Sinyal",
    description: "Fitur yang berisikan rangkuman Analisis Teknikal beragam Saham AS berdasarkan strategi teknikal, seperti Bollinger Bands and Stochastic Oscillator, Ensemble Trend Following, serta MACD and RSI Convergence.",
    image: "traderSignalsAlertStockNew.webp",
  },
];

export function UsStockLandingPage() {
  const [active, setActive] = useActiveStep(FEATURES.length);

  return (
    <div className={usStockLandingPageStyles.proTradersSection}>
      <h2 className={tradingFeaturesSectionStyles.title}>{"Fitur Pro untuk "}<span style={{ color: "#383981" }}>Traders</span>{" Pro"}</h2>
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
                  <div className={tradingFeaturesSectionStyles.bannerContainer}>
                    <div className={tradingFeaturesSectionStyles.leftColumn}>
                      <div className={tradingFeaturesSectionStyles.contentWrapper}>
                        <div className={tradingFeaturesSectionStyles.slideTitle}>{item.slideTitle}</div>
                        <div className={tradingFeaturesSectionStyles.description}>{item.description}</div>
                        <div className={tradingFeaturesSectionStyles.linkWrapper}>
                          <div className={tradingFeaturesSectionStyles.linkContainer}>
                            <PageLink className={tradingFeaturesSectionStyles.link} href="/fitur/fitur-pro">Pelajari lebih lanjut</PageLink>
                            <div className={tradingFeaturesSectionStyles.linkIconWrapper}>
                              <div className={tradingFeaturesSectionStyles.linkIcon}>
                                <PageImage file="rightArrowPurple.webp" width={11} height={8} alt="rightArrow" />
                              </div>
                            </div>
                          </div>
                        </div>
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
