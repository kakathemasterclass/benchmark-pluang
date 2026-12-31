import { PageShell } from "../../shared/page-shell";
import { BlogTabHeader } from "./blog-tab-header";
import { BlogHeroBanner } from "./blog-hero-banner";
import { Breadcrumbs } from "./breadcrumbs";
import { RecommendTopic } from "./recommend-topic";
import { WebPromotions } from "./web-promotions";
import { NewsContainer } from "./news-container";
import { WebAcademySection } from "./web-academy-section";
import { WebGlossarySec } from "./web-glossary-sec";


export function AkademiPage() {
  return (
    <PageShell theme="solid" academy>
      <BlogTabHeader />
      <BlogHeroBanner />
      <Breadcrumbs />
      <RecommendTopic />
      <WebPromotions />
      <NewsContainer />
      <WebAcademySection />
      <WebGlossarySec />
    </PageShell>
  );
}
