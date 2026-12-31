import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import mutualFundStyles from "./mutual-fund.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, mutualFundStyles.heroBannerBackground)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={heroBannerStyles.heroTitle}>
            <span style={{ color: "#FFFFFF", fontWeight: "700" }}>Investasi Tanpa Cemas</span>
            {" dengan Reksa Dana"}
          </h1>
          <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Investasi ke 80+ Reksa Dana terpilih, mulai dari Reksa Dana Pasar Uang hingga Reksa Dana Saham, seperti Sucorinvest Money Market Fund dan Batavia Dana Saham.</p>
          <div className={bannerBtnStyles.buttonWrapper}>
            <div>
              <div className={signUpLoginStyles.signupLoginContainer}>
                <div className={signUpLoginStyles.signupLoginItem}>
                  <PageLink href="/explore/indo-market/funds">
                    <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Eksplor Reksa Dana</button>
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
        <div className={heroBannerStyles.heroImageWrapper}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="mfAssetsHerobanner.webp" width={800} height={600} alt="Investasi Tanpa Cemas dengan Reksa Dana" />
          </picture>
        </div>
      </div>
    </div>
  );
}
