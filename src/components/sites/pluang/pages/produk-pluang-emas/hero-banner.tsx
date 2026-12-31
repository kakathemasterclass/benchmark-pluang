import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import goldStyles from "./gold.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, goldStyles.bannerBackgroundColor)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={heroBannerStyles.heroTitle}>
            <div style={{ color: "#000" }}><span style={{ fontWeight: "600" }}>Cara Termudah</span>{" untuk Investasi Emas"}</div>
          </h1>
          <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>
            <span style={{ color: "#000" }}>Bangun portofolio ideal dengan investasi Emas, aman dan teruji secara historikal, mulai dari Rp10.000. Jadikan Emas sebagai lindung nilai dalam jangka panjang melawan inflasi dan penurunan pasar.</span>
          </p>
          <div className={bannerBtnStyles.buttonWrapper}>
            <div>
              <div className={signUpLoginStyles.signupLoginContainer}>
                <div className={signUpLoginStyles.signupLoginItem}>
                  <PageLink href="/explore/metals-plus/gold">
                    <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Eksplor Emas</button>
                  </PageLink>
                </div>
              </div>
            </div>
            <div>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <button className={cn(customButtonStyles.button, goldStyles.downloadButton)} type="button">Download</button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, goldStyles.downloadButtonDesktop)}>Download</DownloadButton>
              </div>
            </div>
          </div>
        </div>
        <div className={heroBannerStyles.heroImageWrapper}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="goldAssetsHerobanner.webp" width={800} height={600} alt="Cara Termudah untuk Investasi Emas" />
          </picture>
        </div>
      </div>
    </div>
  );
}
