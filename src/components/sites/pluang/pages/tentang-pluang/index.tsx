import { PageShell } from "../../shared/page-shell";
import { AboutBanner } from "./about-banner";
import { InfinityOpportunities } from "./infinity-opportunities";
import { OurMissions } from "./our-missions";
import { OurPrinciples } from "./our-principles";
import { Founders } from "./founders";
import { Founders2 } from "./founders2";
import { OurJourney } from "./our-journey";
import { OurJourney2 } from "./our-journey2";
import { AboutUs } from "./about-us";
import { WebFooterBanner } from "./web-footer-banner";
import { AboutUs2 } from "./about-us2";


export function TentangPluangPage() {
  return (
    <PageShell theme="overlay">
      <AboutBanner />
      <InfinityOpportunities />
      <OurMissions />
      <OurPrinciples />
      <Founders />
      <Founders2 />
      <OurJourney />
      <OurJourney2 />
      <AboutUs />
      <WebFooterBanner />
      <AboutUs2 />
    </PageShell>
  );
}
