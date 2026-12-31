import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhyPluangCard } from "./why-pluang-card";
import { USDYieldPageDetails } from "./usd-yield-page-details";
import { HowUseFeature } from "./how-use-feature";
import { USDYieldPageDetails2 } from "./usd-yield-page-details2";
import { OtherFeatureCard } from "./other-feature-card";
import { WebFooterBanner } from "./web-footer-banner";


export function FiturUsdYieldPage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <WhyPluangCard />
      <USDYieldPageDetails />
      <HowUseFeature />
      <USDYieldPageDetails2 />
      <OtherFeatureCard />
      <WebFooterBanner />
    </PageShell>
  );
}
