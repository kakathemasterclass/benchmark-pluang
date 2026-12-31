import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { YieldHeroAurora } from "../../shared/yield-hero-aurora";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import idrYieldPageStyles from "./idr-yield-page.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function IDRYieldPage() {
  return (
    <div className={idrYieldPageStyles.hero}>
      <YieldHeroAurora />
      <div className={cn(heroBannerStyles.heroWrapper, idrYieldPageStyles.heroBannerWrapper)}>
        <div className={heroBannerStyles.heroContainer}>
          <div className={cn(heroBannerStyles.heroContent, idrYieldPageStyles.heroContent)}>
            <h1 className={heroBannerStyles.heroTitle}>Dapatkan reward dari saldo IDR Savings</h1>
            <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Aktifkan sekali, dapatkan reward dari saldo IDR Savings setiap hari. Tanpa lock-in, bisa ditarik kapan saja.</p>
            <div className={idrYieldPageStyles.heroDownload}>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <button className={cn(customButtonStyles.button, idrYieldPageStyles.heroDownloadButton)} type="button">Download</button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, idrYieldPageStyles.heroDownloadButton, idrYieldPageStyles.heroDownloadButtonPc)}>Download</DownloadButton>
              </div>
            </div>
          </div>
          <div className={cn(heroBannerStyles.heroImageWrapper, idrYieldPageStyles.heroImage)}>
            <picture>
              <source media="(max-width: 999px)" srcSet="/sites/pluang/pages/idr-banner-image.webp" />
              <PageImage className={cn(heroBannerStyles.heroImage, idrYieldPageStyles.heroBannerImage)} file="idr-banner-image.webp" width={800} height={600} alt="Dapatkan reward dari saldo IDR Savings" />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
