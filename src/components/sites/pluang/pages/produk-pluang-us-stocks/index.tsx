import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { UsStockEtf } from "./us-stock-etf";
import { WhyInvestment } from "./why-investment";
import { UsStockLandingPage } from "./us-stock-landing-page";
import { UsStockLandingPage2 } from "./us-stock-landing-page2";
import { UsStockTable } from "./us-stock-table";
import { TransparentPricing } from "./transparent-pricing";
import { UsStockProductPageDetail } from "./us-stock-product-page-detail";
import { UsStocksFaq } from "./us-stocks-faq";
import { SafeAndSecure } from "./safe-and-secure";
import { WebFooterBanner } from "./web-footer-banner";


export function ProdukPluangUsStocksPage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <UsStockEtf />
      <WhyInvestment />
      <UsStockLandingPage />
      <UsStockLandingPage2 />
      <UsStockTable />
      <TransparentPricing />
      <UsStockProductPageDetail />
      <UsStocksFaq />
      <SafeAndSecure />
      <WebFooterBanner />
    </PageShell>
  );
}
