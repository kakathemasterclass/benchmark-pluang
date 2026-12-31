import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhatIsCard } from "./what-is-card";
import { CryptoFuturesEpisode } from "./crypto-futures-episode";
import { SplitBannerCryptoFutures } from "./split-banner-crypto-futures";
import { FeaturePrice } from "./feature-price";
import { CryptoPerpsSimulations } from "./crypto-perps-simulations";
import { StartCryptoFutures } from "./start-crypto-futures";
import { ArticleSliderSection } from "./article-slider-section";
import { SafeAndSecure } from "./safe-and-secure";
import { Faq } from "./faq";
import styles from "./crypto-features.module.css";

export function ProdukFuturesKriptoPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.featurePage}>
        <HeroBanner />
        <WhatIsCard />
        <CryptoFuturesEpisode />
        <SplitBannerCryptoFutures />
        <FeaturePrice />
        <CryptoPerpsSimulations />
        <StartCryptoFutures />
        <ArticleSliderSection />
        <SafeAndSecure />
        <Faq />
      </div>
    </PageShell>
  );
}
