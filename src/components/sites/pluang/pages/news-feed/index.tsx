import { PageShell } from "../../shared/page-shell";
import { NewsListingPage } from "./news-listing-page";
import { NewsListingPage2 } from "./news-listing-page2";
import { WebFooterBanner } from "./web-footer-banner";


export function NewsFeedPage() {
  return (
    <PageShell theme="overlay" widget={false}>
      <NewsListingPage />
      <NewsListingPage2 />
      <WebFooterBanner />
    </PageShell>
  );
}
