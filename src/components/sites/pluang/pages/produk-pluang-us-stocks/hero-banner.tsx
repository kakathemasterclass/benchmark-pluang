import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import usStockLandingPageStyles from "./us-stock-landing-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, usStockLandingPageStyles.bannerBackgroundColor)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={heroBannerStyles.heroTitle}>
            {"Investasi di "}
            <span style={{ fontWeight: "600" }}>Pasar Terbesar Dunia</span>
            {" dengan Saham AS"}
          </h1>
          <p className={heroBannerStyles.heroDescription}>Perkuat portofolio investasimu dengan 650+ perusahaan AS dengan kapitalisasi pasar lebih dari $150T. Nikmati kepemilikan saham AS fraksional asli atas nama pribadimu melalui Pluang. Investasi skala global untuk keuntungan optimal. Mulai dengan 0% biaya transaksi*.</p>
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
            <PageImage className={heroBannerStyles.heroImage} file="usStockAssetsHerobanner.webp" width={800} height={600} alt="Investasi di Pasar Terbesar Dunia dengan Saham AS" />
          </picture>
        </div>
      </div>
    </div>
  );
}
