import { PageShell } from "../../shared/page-shell";
import { BlogTabHeader } from "./blog-tab-header";
import { BlogHeroBanner } from "./blog-hero-banner";
import { WebNews } from "./web-news";


export function AkademiBeritaAnalisisPage() {
  return (
    <PageShell theme="solid" academy>
      <BlogTabHeader />
      <BlogHeroBanner />
      <WebNews />
    </PageShell>
  );
}
