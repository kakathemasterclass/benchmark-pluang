import { PageShell } from "../../shared/page-shell";
import { PluangPlusBanner } from "./pluang-plus-banner";
import { PluangCardHeading } from "./pluang-card-heading";
import { PluangCardHeading2 } from "./pluang-card-heading2";
import { PluangCardHeading3 } from "./pluang-card-heading3";
import { FeatureSection } from "./feature-section";
import { MemberStory } from "./member-story";
import { Gallery } from "./gallery";
import { PluangPlusTestimonial } from "./pluang-plus-testimonial";
import { MediaAssets } from "./media-assets";
import { WebFooterBanner } from "./web-footer-banner";


export function PluangPlusPage() {
  return (
    <PageShell theme="overlay">
      <PluangPlusBanner />
      <PluangCardHeading />
      <PluangCardHeading2 />
      <PluangCardHeading3 />
      <FeatureSection />
      <MemberStory />
      <Gallery />
      <PluangPlusTestimonial />
      <MediaAssets />
      <WebFooterBanner />
    </PageShell>
  );
}
