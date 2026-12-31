import { AnytimeAnywhere } from "./anytime-anywhere";
import { AwardsPartners } from "./awards-partners";
import { DiscoverUpdates } from "./discover-updates";
import { DownloadWidget } from "./download-widget";
import { HOME_SEO } from "./footer-content";
import { HeroBanner } from "./hero-banner";
import { InvestBeyond } from "./invest-beyond";
import { InvestmentAssets } from "./investment-assets";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StartTrading } from "./start-trading";
import { SuperApp } from "./super-app";
import { Testimonials } from "./testimonials";
import { ExclusiveBenefits, MoneyProtected, TransparentFees } from "./trust-sections";

export function PluangHome() {
  return (
    <>
      <SiteHeader />
      <main className="flex w-full flex-col">
        <HeroBanner />
        <InvestBeyond />
        <InvestmentAssets />
        <StartTrading />
        <AnytimeAnywhere />
        <ExclusiveBenefits />
        <TransparentFees />
        <MoneyProtected />
        <DiscoverUpdates />
        <Testimonials />
        <AwardsPartners />
        <SuperApp />
      </main>
      <SiteFooter seo={HOME_SEO} />
      <DownloadWidget />
    </>
  );
}
