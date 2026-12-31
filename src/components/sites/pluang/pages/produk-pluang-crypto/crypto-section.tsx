"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import cryptoStyles from "./crypto.module.css";
import tradingFeaturesSectionStyles from "../../shared/styles/trading-features-section.module.css";

const TABS = [
  { tab: "Order Book" },
  { tab: "Advanced Orders" },
  { tab: "Chart Teknikal" },
];

const PANELS = [
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Order Book Crypto",
        description: "Dapatkan akses terhadap market depth, evaluasi likuiditas setiap aset, dan kumpulkan informasi mengenai demand dan supply pasar saat ini.",
        image: "cryptoOrderBook.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Advanced Orders",
        description: "Kelola risiko dan manfaatkan peluang dengan Limit Order, Stop Order, dan Stop-Limit Order.",
        image: "cryptoAdvanceOrder.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Chart Teknikal",
        description: "Dapatkan akses ke 50+ indikator teknikal dan 20+ alat gambar, yang didukung oleh Trading View.",
        image: "cryptoSplitBanner.webp",
      },
    ],
  },
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Order Book Crypto",
        description: "Dapatkan akses terhadap market depth, evaluasi likuiditas setiap aset, dan kumpulkan informasi mengenai demand dan supply pasar saat ini.",
        image: "cryptoOrderBook.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Advanced Orders",
        description: "Kelola risiko dan manfaatkan peluang dengan Limit Order, Stop Order, dan Stop-Limit Order.",
        image: "cryptoAdvanceOrder.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Chart Teknikal",
        description: "Dapatkan akses ke 50+ indikator teknikal dan 20+ alat gambar, yang didukung oleh Trading View.",
        image: "cryptoSplitBanner.webp",
      },
    ],
  },
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Order Book Crypto",
        description: "Dapatkan akses terhadap market depth, evaluasi likuiditas setiap aset, dan kumpulkan informasi mengenai demand dan supply pasar saat ini.",
        image: "cryptoOrderBook.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Advanced Orders",
        description: "Kelola risiko dan manfaatkan peluang dengan Limit Order, Stop Order, dan Stop-Limit Order.",
        image: "cryptoAdvanceOrder.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Chart Teknikal",
        description: "Dapatkan akses ke 50+ indikator teknikal dan 20+ alat gambar, yang didukung oleh Trading View.",
        image: "cryptoSplitBanner.webp",
      },
    ],
  },
];

export function CryptoSection() {
  const [active, setActive] = useActiveStep(3);
  const panel = PANELS[active];
  return (
    <div className={cryptoStyles.proTradersSection}>
      <h2 className={tradingFeaturesSectionStyles.title}>{"Fitur Pro untuk "}<span style={{ color: "#383981" }}>Traders</span>{" Pro"}</h2>
      <div className={tradingFeaturesSectionStyles.featuresWrapper}>
        <div className={tradingFeaturesSectionStyles.tabsContainer}>
          <div className={tradingFeaturesSectionStyles.tabsWrapper}>
            {TABS.map((item, index) => (
              <button key={index} className={cn(tradingFeaturesSectionStyles.tab, active === index && tradingFeaturesSectionStyles.tabActive)} onClick={() => setActive(index)} type="button" aria-pressed={active === index}>{item.tab}</button>
            ))}
          </div>
        </div>
        <div className={tradingFeaturesSectionStyles.slidesContainer}>
          {panel.slideActives.map((item, index) => (
            <div key={index} className={cn(tradingFeaturesSectionStyles.slideWrapper, item.className)}>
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
