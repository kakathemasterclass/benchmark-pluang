import { PageShell } from "../../shared/page-shell";
import { BlogTabHeader } from "./blog-tab-header";
import { BlogHeroBanner } from "./blog-hero-banner";
import { WebBlogs } from "./web-blogs";


export function AkademiBlogPage() {
  return (
    <PageShell theme="solid" academy>
      <BlogTabHeader />
      <BlogHeroBanner />
      <WebBlogs />
    </PageShell>
  );
}
