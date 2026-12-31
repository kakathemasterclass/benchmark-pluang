import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import leveragePageStyles from "./leverage-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, leveragePageStyles.heroBannerLeverage)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={cn(heroBannerStyles.heroTitle, leveragePageStyles.heroTitle)}>{"Maksimalkan "}<br />{"keuntungan dengan "}<br /><span>Leverage!</span></h1>
          <p className={heroBannerStyles.heroDescription}>Dapatkan hingga 4x daya beli di 650+ Saham AS dan ETF dengan 0% biaya harian leverage.*</p>
          <div className={heroBannerStyles.termsApply}>{"*S&K berlaku"}</div>
          <div className={bannerBtnStyles.buttonWrapper}>
            <div>
              <div className={signUpLoginStyles.signupLoginContainer}>
                <div className={signUpLoginStyles.signupLoginItem}>
                  <PageLink href="https://trade.pluang.com/login">
                    <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Trading di Web</button>
                  </PageLink>
                </div>
              </div>
            </div>
            <div>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <DownloadButton className={cn(customButtonStyles.button, downloadButtonModalStyles.outlineBtn)}>Download</DownloadButton>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download</DownloadButton>
              </div>
            </div>
          </div>
        </div>
        <div className={cn(heroBannerStyles.heroImageWrapper, leveragePageStyles.heroImageSection)}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="leverageBanner.webp" width={800} height={600} alt="Maksimalkan keuntungan dengan Leverage!" />
          </picture>
        </div>
      </div>
    </div>
  );
}
