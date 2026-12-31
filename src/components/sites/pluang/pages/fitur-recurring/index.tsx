import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhatIsCard } from "./what-is-card";
import { WhyPluangCard } from "./why-pluang-card";
import { RecurringSimulation } from "./recurring-simulation";
import { HowUseFeature } from "./how-use-feature";
import { RecurringFaq } from "./recurring-faq";
import { OtherFeatureCard } from "./other-feature-card";
import { WebFooterBanner } from "./web-footer-banner";


export function FiturRecurringPage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <WhatIsCard />
      <WhyPluangCard />
      <RecurringSimulation />
      <HowUseFeature />
      <RecurringFaq />
      <OtherFeatureCard />
      <WebFooterBanner />
    </PageShell>
  );
}
