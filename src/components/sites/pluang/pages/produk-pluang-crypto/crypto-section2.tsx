"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import cryptoStyles from "./crypto.module.css";
import tradingFeaturesSectionStyles from "../../shared/styles/trading-features-section.module.css";

const PANELS = [
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Pocket",
        description: "Investasi dalam beberapa Aset Crypto dalam satu transaksi. Pilih dari 5+ Pocket yang dikurasi atau buat Pocket-mu sendiri! ",
        image: "cryptoInvertBanner.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Investasi Rutin",
        description: "Investasi rutin dengan Dollar-Cost Averaging (DCA). Atur investasi Aset Crypto secara otomatis sesuai kebutuhanmu.",
        image: "cryptoInvertBanner2.webp",
      },
    ],
  },
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Pocket",
        description: "Investasi dalam beberapa Aset Crypto dalam satu transaksi. Pilih dari 5+ Pocket yang dikurasi atau buat Pocket-mu sendiri! ",
        image: "cryptoInvertBanner.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Investasi Rutin",
        description: "Investasi rutin dengan Dollar-Cost Averaging (DCA). Atur investasi Aset Crypto secara otomatis sesuai kebutuhanmu.",
        image: "cryptoInvertBanner2.webp",
      },
    ],
  },
];

export function CryptoSection2() {
  const [active, setActive] = useActiveStep(2);
  const panel = PANELS[active];
  return (
    <div className={cryptoStyles.investorSection}>
      <h2 className={tradingFeaturesSectionStyles.title}>{"Dirancang untuk "}<span style={{ color: "#1A796E" }}>Investor</span></h2>
      <div className={tradingFeaturesSectionStyles.featuresWrapper}>
        <div className={tradingFeaturesSectionStyles.tabsContainer}>
          <div className={tradingFeaturesSectionStyles.tabsWrapper}>
            <button className={cn(tradingFeaturesSectionStyles.tab, active === 0 && tradingFeaturesSectionStyles.tabActive)} onClick={() => setActive(0)} type="button" aria-pressed={active === 0}>Pocket</button>
            <button className={cn(tradingFeaturesSectionStyles.tab, active === 1 && tradingFeaturesSectionStyles.tabActive)} onClick={() => setActive(1)} type="button" aria-pressed={active === 1}>Investasi Rutin</button>
          </div>
        </div>
        <div className={tradingFeaturesSectionStyles.slidesContainer}>
          {panel.slideActives.map((item, index) => (
            <div key={index} className={cn(tradingFeaturesSectionStyles.slideWrapper, item.className)}>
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
