import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import optionsPageStyles from "./options-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import heroActionButtonsStyles from "../../shared/styles/hero-action-buttons.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, optionsPageStyles.bannerBackgroundColor)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={heroBannerStyles.heroTitle}>
            {"Maksimalkan Cuan dengan "}
            <span style={{ color: "#cefe06", fontWeight: "500" }}>Options Trading</span>
            {" pertama di Indonesia"}
          </h1>
          <p className={heroBannerStyles.heroDescription}>Nikmati biaya trading gratis hingga $30 selama 30 hari sejak transaksi options pertama kamu!</p>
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
        </div>
        <div className={cn(heroBannerStyles.heroImageWrapper, optionsPageStyles.bannerContentSection)}>
          <picture>
            <PageImage className={cn(heroBannerStyles.heroImage, optionsPageStyles.bannerImageSection)} file="optionsPhoneCoin.webp" width={800} height={600} alt="Maksimalkan Cuan dengan Options Trading pertama di Indonesia" />
          </picture>
        </div>
      </div>
    </div>
  );
}
