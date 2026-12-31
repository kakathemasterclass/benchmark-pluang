import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { PluangTrading } from "./pluang-trading";
import { TradingBannerSlide } from "./trading-banner-slide";
import { DashboardBannerSlide } from "./dashboard-banner-slide";
import { PluangTrading2 } from "./pluang-trading2";
import { LearnMoreTrading } from "./learn-more-trading";
import { PluangTrading3 } from "./pluang-trading3";
import { OtherFeatureCard } from "./other-feature-card";
import { WebFooterBanner } from "./web-footer-banner";


export function FiturPluangWebTradingPage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <PluangTrading />
      <TradingBannerSlide />
      <DashboardBannerSlide />
      <PluangTrading2 />
      <LearnMoreTrading />
      <PluangTrading3 />
      <OtherFeatureCard />
      <WebFooterBanner />
    </PageShell>
  );
}
