import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import cryptoStyles from "./crypto.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, cryptoStyles.bannerBackgroundColor)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={heroBannerStyles.heroTitle}>Platform Trading Crypto Paling Canggih</h1>
          <p className={heroBannerStyles.heroDescription}>Advanced Orders. Advanced Charts. Advanced Web Trading. Mulai trading 620+ aset crypto dengan fitur Pro terbaik, kini dengan biaya transaksi 0%!*</p>
          <div className={heroBannerStyles.termsApply}>{"*S&K berlaku"}</div>
          <div className={bannerBtnStyles.buttonWrapper}>
            <div className={bannerBtnStyles.tradeButton}>
              <div className={signUpLoginStyles.signupLoginContainer}>
                <div className={signUpLoginStyles.signupLoginItem}>
                  <PageLink href="https://trade.pluang.com/login">
                    <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Trading di Web</button>
                  </PageLink>
                </div>
              </div>
            </div>
            <div className={downloadButtonModalStyles.container}>
              <div className={downloadButtonModalStyles.linkWrapper}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <button className={cn(customButtonStyles.button, downloadButtonModalStyles.downloadButtonMobile)} type="button">Download Pluang App</button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download App</DownloadButton>
              </div>
            </div>
          </div>
        </div>
        <div className={heroBannerStyles.heroImageWrapper}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="cryptoNewHeroBanner.webp" width={800} height={600} alt="Platform Trading Crypto Paling Canggih" />
          </picture>
        </div>
      </div>
    </div>
  );
}
