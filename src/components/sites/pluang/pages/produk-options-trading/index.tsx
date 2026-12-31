import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { OptionsPage } from "./options-page";
import { OptionCallPutCard } from "./option-call-put-card";
import { WhyOptionsCard } from "./why-options-card";
import { OptionsSimulations } from "./options-simulations";
import { WhyInvestment } from "./why-investment";
import { ArticleSliderSection } from "./article-slider-section";
import { Faq } from "./faq";
import { SafeAndSecure } from "./safe-and-secure";
import { OptionFooterBanner } from "./option-footer-banner";
import styles from "./options-page.module.css";

export function ProdukOptionsTradingPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.optionsContainer}>
        <HeroBanner />
        <OptionsPage />
        <OptionCallPutCard />
        <WhyOptionsCard />
        <OptionsSimulations />
        <WhyInvestment />
        <ArticleSliderSection />
        <Faq />
        <SafeAndSecure />
        <OptionFooterBanner />
      </div>
    </PageShell>
  );
}
