import { PageShell } from "../../shared/page-shell";
import { BannerSection } from "./banner-section";
import { StakingUspSection } from "./staking-usp-section";
import { PassiveReward } from "./passive-reward";
import { FavoriteCryptoAssets } from "./favorite-crypto-assets";
import { StakingSlider } from "./staking-slider";
import { UnlockFullValue } from "./unlock-full-value";
import { SafeSecureSection } from "./safe-secure-section";
import { ArticleSliderSection } from "./article-slider-section";
import { Faq } from "./faq";
import styles from "./staking-page.module.css";

export function FiturStakingPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.backgroundWrapper}>
        <BannerSection />
        <StakingUspSection />
        <PassiveReward />
        <FavoriteCryptoAssets />
        <StakingSlider />
        <UnlockFullValue />
        <SafeSecureSection />
        <ArticleSliderSection />
        <Faq />
      </div>
    </PageShell>
  );
}
