import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhatIsCard } from "./what-is-card";
import { PocketSection } from "./pocket-section";
import { WhyPluangCard } from "./why-pluang-card";
import { PocketCollections } from "./pocket-collections";
import { HowPocketUse } from "./how-pocket-use";
import { PocketSection4 } from "./pocket-section4";
import { OtherFeatureCard } from "./other-feature-card";
import { WebFooterBanner } from "./web-footer-banner";


export function FiturPocketPage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <WhatIsCard />
      <PocketSection />
      <WhyPluangCard />
      <PocketCollections />
      <HowPocketUse />
      <PocketSection4 />
      <OtherFeatureCard />
      <WebFooterBanner />
    </PageShell>
  );
}
