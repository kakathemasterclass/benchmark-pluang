import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhatIsCard } from "./what-is-card";
import { WhyPluangCard } from "./why-pluang-card";
import { LeverageSection } from "./leverage-section";
import { LeverageSection2 } from "./leverage-section2";
import { HowUseFeature } from "./how-use-feature";
import { LeveragePage } from "./leverage-page";
import { LeverageSection3 } from "./leverage-section3";
import { OtherFeatureCard } from "./other-feature-card";
import { SafeAndSecure } from "./safe-and-secure";
import { WebFooterBanner } from "./web-footer-banner";


export function FiturLeveragePage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <WhatIsCard />
      <WhyPluangCard />
      <LeverageSection />
      <LeverageSection2 />
      <HowUseFeature />
      <LeveragePage />
      <LeverageSection3 />
      <OtherFeatureCard />
      <SafeAndSecure />
      <WebFooterBanner />
    </PageShell>
  );
}
