"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import tradingFeaturesSectionStyles from "../../shared/styles/trading-features-section.module.css";
import dashboardBannerSlideStyles from "./dashboard-banner-slide.module.css";

const TABS = [
  { tab: "Watchlist & Screener" },
  { tab: "Tampilan Portofolio & Status Order" },
  { tab: "Pengingat Harga" },
  { tab: "Laporan" },
];

const PANELS = [
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Watchlist & Screener",
        description: "Pantau aset favorit kamu dengan Watchlist. Buat beberapa daftar atau gunakan screener yang ada seperti 52-Week High atau Top Gainers.",
        image: "tradeMultiDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Tampilan Portofolio & Status Order",
        description: "Pantau portofolio dan status order kamu dengan mudah dan secara real-time.",
        image: "tradePortfolioDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Pengingat Harga",
        description: "Dapatkan pemberitahuan tentang perubahan harga aset tertentu.",
        image: "tradePriceAlertDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Laporan",
        description: "Lihat dan download riwayat transaksi, order, dan laporan pajak kamu dengan mudah.",
        image: "tradeReportsDashboard.webp",
      },
    ],
  },
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Watchlist & Screener",
        description: "Pantau aset favorit kamu dengan Watchlist. Buat beberapa daftar atau gunakan screener yang ada seperti 52-Week High atau Top Gainers.",
        image: "tradeMultiDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Tampilan Portofolio & Status Order",
        description: "Pantau portofolio dan status order kamu dengan mudah dan secara real-time.",
        image: "tradePortfolioDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Pengingat Harga",
        description: "Dapatkan pemberitahuan tentang perubahan harga aset tertentu.",
        image: "tradePriceAlertDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Laporan",
        description: "Lihat dan download riwayat transaksi, order, dan laporan pajak kamu dengan mudah.",
        image: "tradeReportsDashboard.webp",
      },
    ],
  },
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Watchlist & Screener",
        description: "Pantau aset favorit kamu dengan Watchlist. Buat beberapa daftar atau gunakan screener yang ada seperti 52-Week High atau Top Gainers.",
        image: "tradeMultiDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Tampilan Portofolio & Status Order",
        description: "Pantau portofolio dan status order kamu dengan mudah dan secara real-time.",
        image: "tradePortfolioDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Pengingat Harga",
        description: "Dapatkan pemberitahuan tentang perubahan harga aset tertentu.",
        image: "tradePriceAlertDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Laporan",
        description: "Lihat dan download riwayat transaksi, order, dan laporan pajak kamu dengan mudah.",
        image: "tradeReportsDashboard.webp",
      },
    ],
  },
  {
    slideActives: [
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Watchlist & Screener",
        description: "Pantau aset favorit kamu dengan Watchlist. Buat beberapa daftar atau gunakan screener yang ada seperti 52-Week High atau Top Gainers.",
        image: "tradeMultiDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Tampilan Portofolio & Status Order",
        description: "Pantau portofolio dan status order kamu dengan mudah dan secara real-time.",
        image: "tradePortfolioDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideInactive,
        slideTitle: "Pengingat Harga",
        description: "Dapatkan pemberitahuan tentang perubahan harga aset tertentu.",
        image: "tradePriceAlertDashboard.webp",
      },
      {
        className: tradingFeaturesSectionStyles.slideActive,
        slideTitle: "Laporan",
        description: "Lihat dan download riwayat transaksi, order, dan laporan pajak kamu dengan mudah.",
        image: "tradeReportsDashboard.webp",
      },
    ],
  },
];

export function DashboardBannerSlide() {
  const [active, setActive] = useActiveStep(4);
  const panel = PANELS[active];
  return (
    <div className={dashboardBannerSlideStyles.tabSlide}>
      <div className={dashboardBannerSlideStyles.sectionHeading}>
        <div className={dashboardBannerSlideStyles.dashboardHeading}>Dashboard Trader</div>
      </div>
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
