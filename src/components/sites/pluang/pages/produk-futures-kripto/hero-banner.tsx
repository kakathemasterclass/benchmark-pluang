import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import cryptoFeaturesStyles from "./crypto-features.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import heroActionButtonsStyles from "../../shared/styles/hero-action-buttons.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, cryptoFeaturesStyles.bannerBackgroundColor)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={cn(heroBannerStyles.heroContent, cryptoFeaturesStyles.bannerContentSection)}>
          <h1 className={heroBannerStyles.heroTitle}>{"#BukaPluang Trading "}<br />{" "}<span>Crypto Futures</span></h1>
          <p className={heroBannerStyles.heroDescription}>
            {"dan Maksimalkan dengan 25x Leverage & Short."}
            <br />
            Mulai trading dengan 0% biaya transaksi*.
          </p>
          <div className={cryptoFeaturesStyles.termsApply}>{"*S&K berlaku"}</div>
          <div className={heroActionButtonsStyles.actionButtonWrapper}>
            <div className={heroActionButtonsStyles.tradeButtonNeon}>
              <div className={signUpLoginStyles.signupLoginContainer}>
                <div className={signUpLoginStyles.signupLoginItem}>
                  <PageLink href="https://trade.pluang.com/login">
                    <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Go To Pluang Trade</button>
                  </PageLink>
                </div>
              </div>
            </div>
            <div className={heroActionButtonsStyles.downloadButtonNeon}>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <DownloadButton className={cn(customButtonStyles.button, downloadButtonModalStyles.outlineBtn)}>Download Pluang App</DownloadButton>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download App</DownloadButton>
              </div>
            </div>
          </div>
          <div className={cryptoFeaturesStyles.regulatedBox}>
            <div className={cryptoFeaturesStyles.licenseTitle}>Berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK)</div>
            <div className={cryptoFeaturesStyles.licenseTitle}>Transaksi diawasi oleh</div>
            <PageImage file="cryptoPromoLogoBsc.webp" width={441} height={38} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
        </div>
        <div className={cn(heroBannerStyles.heroImageWrapper, cryptoFeaturesStyles.bannerImageSection)}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="cryptoFuturesHeroImgId.webp" width={800} height={600} alt="#BukaPluang Trading  Crypto Futures" />
          </picture>
        </div>
      </div>
    </div>
  );
}
