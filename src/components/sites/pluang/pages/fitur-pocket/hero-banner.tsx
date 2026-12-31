import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import pocketPageStyles from "./pocket-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, pocketPageStyles.heroBannerLeverage)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={cn(heroBannerStyles.heroTitle, pocketPageStyles.heroTitle)}><span>Koleksi aset</span>{" pilihan untuk kamu!"}</h1>
          <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Tidak tahu harus berinvestasi apa? Pocket memungkinkan kamu untuk berinvestasi di sekumpulan aset berdasarkan suatu tema dan tren</p>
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
        <div className={cn(heroBannerStyles.heroImageWrapper, pocketPageStyles.heroImageSection)}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="pocketBanner.webp" width={800} height={600} alt="Koleksi aset pilihan untuk kamu!" />
          </picture>
        </div>
      </div>
    </div>
  );
}
