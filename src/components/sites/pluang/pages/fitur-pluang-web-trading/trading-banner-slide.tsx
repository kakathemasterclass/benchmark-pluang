"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import tradingBannerSlideStyles from "./trading-banner-slide.module.css";
import tradingFeaturesSectionStyles from "../../shared/styles/trading-features-section.module.css";

const TABS = [
  { tab: "Indikator" },
  { tab: "Order Book" },
  { tab: "Advanced Order" },
  { tab: "Trading di Chart" },
  { tab: "Tampilan Multi-Chart" },
];

const PANELS = [
  {
    className: tradingFeaturesSectionStyles.slideActive,
    className2: tradingFeaturesSectionStyles.slideInactive,
    className3: tradingFeaturesSectionStyles.slideInactive,
    className4: tradingFeaturesSectionStyles.slideInactive,
    className5: tradingFeaturesSectionStyles.slideInactive,
  },
  {
    className: tradingFeaturesSectionStyles.slideInactive,
    className2: tradingFeaturesSectionStyles.slideActive,
    className3: tradingFeaturesSectionStyles.slideInactive,
    className4: tradingFeaturesSectionStyles.slideInactive,
    className5: tradingFeaturesSectionStyles.slideInactive,
  },
  {
    className: tradingFeaturesSectionStyles.slideInactive,
    className2: tradingFeaturesSectionStyles.slideInactive,
    className3: tradingFeaturesSectionStyles.slideActive,
    className4: tradingFeaturesSectionStyles.slideInactive,
    className5: tradingFeaturesSectionStyles.slideInactive,
  },
  {
    className: tradingFeaturesSectionStyles.slideInactive,
    className2: tradingFeaturesSectionStyles.slideInactive,
    className3: tradingFeaturesSectionStyles.slideInactive,
    className4: tradingFeaturesSectionStyles.slideActive,
    className5: tradingFeaturesSectionStyles.slideInactive,
  },
  {
    className: tradingFeaturesSectionStyles.slideInactive,
    className2: tradingFeaturesSectionStyles.slideInactive,
    className3: tradingFeaturesSectionStyles.slideInactive,
    className4: tradingFeaturesSectionStyles.slideInactive,
    className5: tradingFeaturesSectionStyles.slideActive,
  },
];

export function TradingBannerSlide() {
  const [active, setActive] = useActiveStep(5);
  const panel = PANELS[active];
  return (
    <div className={tradingBannerSlideStyles.slide}>
      <div className={tradingBannerSlideStyles.section}>
        <div className={tradingBannerSlideStyles.wrap}>
          <div className={tradingBannerSlideStyles.heading}>
            <span>Didukung oleh</span>
            <PageImage file="tradingviewLogo.webp" width={157} height={24} alt="pluang logo" />
          </div>
          <div className={tradingBannerSlideStyles.description}>
            {"Chart kami disediakan oleh TradingView, platform charting internasional untuk trader dan investor. TradingView menyajikan data pasar berkinerja tinggi seperti EURUSD, BTCUSD, IHSG, serta berbagai alat analisis pasar yang lengkap—mulai dari chart simbol yang mendetail, berita finansial terkini, kalender ekonomi, "}
            <PageLink href="https://www.tradingview.com/screener/" target="_blank">Stock Screener</PageLink>
            , dan lainnya. Semua kebutuhan analisis pasar, terintegrasi dalam satu tempat.
          </div>
        </div>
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
          <div className={cn(tradingFeaturesSectionStyles.slideWrapper, panel.className)}>
            <div className={tradingFeaturesSectionStyles.slideItem}>
              <div className={tradingFeaturesSectionStyles.bannerWrapper}>
                <div className={tradingFeaturesSectionStyles.bannerContainer}>
                  <div className={tradingFeaturesSectionStyles.leftColumn}>
                    <div className={tradingFeaturesSectionStyles.contentWrapper}>
                      <div className={tradingFeaturesSectionStyles.slideTitle}>Indikator</div>
                      <div className={tradingFeaturesSectionStyles.description}>Dapatkan sinyal trading dengan 80+ indikator gratis. Aktifkan beberapa indikator sekaligus untuk meningkatkan strategi trading kamu.</div>
                    </div>
                  </div>
                  <div className={tradingFeaturesSectionStyles.rightColumn}>
                    <div className={tradingFeaturesSectionStyles.bannerImageWrapper}>
                      <PageImage className={tradingFeaturesSectionStyles.bannerImage} file="indicatorsFeatures.webp" width={100} height={100} alt="banner" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={cn(tradingFeaturesSectionStyles.slideWrapper, panel.className2)}>
            <div className={tradingFeaturesSectionStyles.slideItem}>
              <div className={tradingFeaturesSectionStyles.bannerWrapper}>
                <div className={tradingFeaturesSectionStyles.bannerContainer}>
                  <div className={tradingFeaturesSectionStyles.leftColumn}>
                    <div className={tradingFeaturesSectionStyles.contentWrapper}>
                      <div className={tradingFeaturesSectionStyles.slideTitle}>Order Book</div>
                      <div className={tradingFeaturesSectionStyles.description}>Dapatkan akses terhadap market depth, evaluasi likuiditas setiap aset, dan kumpulkan informasi mengenai demand dan supply pasar saat ini. Tersedia untuk Crypto.</div>
                    </div>
                  </div>
                  <div className={tradingFeaturesSectionStyles.rightColumn}>
                    <div className={tradingFeaturesSectionStyles.bannerImageWrapper}>
                      <PageImage className={tradingFeaturesSectionStyles.bannerImage} file="orderbookFeature.webp" width={100} height={100} alt="banner" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={cn(tradingFeaturesSectionStyles.slideWrapper, panel.className3)}>
            <div className={tradingFeaturesSectionStyles.slideItem}>
              <div className={tradingFeaturesSectionStyles.bannerWrapper}>
                <div className={tradingFeaturesSectionStyles.bannerContainer}>
                  <div className={tradingFeaturesSectionStyles.leftColumn}>
                    <div className={tradingFeaturesSectionStyles.contentWrapper}>
                      <div className={tradingFeaturesSectionStyles.slideTitle}>Advanced Order</div>
                      <div className={tradingFeaturesSectionStyles.description}>Eksekusi strategi trading kamu secara akurat melalui Limit, Stop, dan Stop Limit Order. Cegah kerugian akibat slippage dengan mudah. Tersedia untuk Crypto dan Saham AS.</div>
                    </div>
                  </div>
                  <div className={tradingFeaturesSectionStyles.rightColumn}>
                    <div className={tradingFeaturesSectionStyles.bannerImageWrapper}>
                      <PageImage className={tradingFeaturesSectionStyles.bannerImage} file="advanceOrderFeature.webp" width={100} height={100} alt="banner" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={cn(tradingFeaturesSectionStyles.slideWrapper, panel.className4)}>
            <div className={tradingFeaturesSectionStyles.slideItem}>
              <div className={tradingFeaturesSectionStyles.bannerWrapper}>
                <div className={tradingFeaturesSectionStyles.bannerContainer}>
                  <div className={tradingFeaturesSectionStyles.leftColumn}>
                    <div className={tradingFeaturesSectionStyles.contentWrapper}>
                      <div className={tradingFeaturesSectionStyles.slideTitle}>Trading di Chart</div>
                      <div className={tradingFeaturesSectionStyles.description}>Trading jadi lebih mudah dengan Pluang Web Trading, didukung oleh TradingView. Buat order kamu dengan mudah, cukup dua kali klik!</div>
                    </div>
                  </div>
                  <div className={tradingFeaturesSectionStyles.rightColumn}>
                    <div className={tradingFeaturesSectionStyles.bannerImageWrapper}>
                      <video style={{ width: "100%", height: "auto" }} autoPlay loop muted playsInline>
                        <source src="/sites/pluang/pages/generalTour.webm" type="video/webm" />
                        <source src="/sites/pluang/pages/generalTour.mp4" type="video/mp4" />
                      </video>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={cn(tradingFeaturesSectionStyles.slideWrapper, panel.className5)}>
            <div className={tradingFeaturesSectionStyles.slideItem}>
              <div className={tradingFeaturesSectionStyles.bannerWrapper}>
                <div className={tradingFeaturesSectionStyles.bannerContainer}>
                  <div className={tradingFeaturesSectionStyles.leftColumn}>
                    <div className={tradingFeaturesSectionStyles.contentWrapper}>
                      <div className={tradingFeaturesSectionStyles.slideTitle}>Tampilan Multi-Chart</div>
                      <div className={tradingFeaturesSectionStyles.description}>Pantau beberapa aset atau jangka waktu dengan layout hingga 8 chart sekaligus. Atur layout sesuai preferensi kamu dan tingkatkan setiap chart dengan indikator.</div>
                    </div>
                  </div>
                  <div className={tradingFeaturesSectionStyles.rightColumn}>
                    <div className={tradingFeaturesSectionStyles.bannerImageWrapper}>
                      <PageImage className={tradingFeaturesSectionStyles.bannerImage} file="multiChartFeature.webp" width={100} height={100} alt="banner" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
