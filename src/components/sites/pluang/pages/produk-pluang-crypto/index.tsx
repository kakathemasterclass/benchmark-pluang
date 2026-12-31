import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhyInvestment } from "./why-investment";
import { CryptoSection } from "./crypto-section";
import { CryptoSection2 } from "./crypto-section2";
import { CryptoSafely } from "./crypto-safely";
import { CryptoSafely2 } from "./crypto-safely2";
import { ExploreTable } from "./explore-table";
import { TransparentPricing } from "./transparent-pricing";
import { CryptoAssetPageDetails } from "./crypto-asset-page-details";
import { CryptoFaqs } from "./crypto-faqs";
import { SafeAndSecure } from "./safe-and-secure";
import { WebFooterBanner } from "./web-footer-banner";


export function ProdukPluangCryptoPage() {
  return (
    <PageShell theme="overlay">
      <HeroBanner />
      <WhyInvestment />
      <CryptoSection />
      <CryptoSection2 />
      <CryptoSafely />
      <CryptoSafely2 />
      <ExploreTable />
      <TransparentPricing />
      <CryptoAssetPageDetails />
      <CryptoFaqs />
      <SafeAndSecure />
      <WebFooterBanner />
    </PageShell>
  );
}
