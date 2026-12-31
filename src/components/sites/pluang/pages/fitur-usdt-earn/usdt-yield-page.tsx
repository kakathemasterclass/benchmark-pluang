import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { YieldHeroAurora } from "../../shared/yield-hero-aurora";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import usdtYieldPageStyles from "./usdt-yield-page.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function USDTYieldPage() {
  return (
    <div className={usdtYieldPageStyles.hero}>
      <YieldHeroAurora />
      <div className={cn(heroBannerStyles.heroWrapper, usdtYieldPageStyles.heroBannerWrapper)}>
        <div className={heroBannerStyles.heroContainer}>
          <div className={cn(heroBannerStyles.heroContent, usdtYieldPageStyles.heroContent)}>
            <h1 className={heroBannerStyles.heroTitle}>Raih hingga 2,18% APR dari USDT kamu</h1>
            <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Manfaatkan USDT yang kamu simpan dengan reward harian dari USDT Earn.</p>
            <div className={usdtYieldPageStyles.heroDownload}>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <button className={cn(customButtonStyles.button, usdtYieldPageStyles.heroDownloadButton)} type="button">Mulai Sekarang</button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, usdtYieldPageStyles.heroDownloadButton, usdtYieldPageStyles.heroDownloadButtonPc)}>Mulai Sekarang</DownloadButton>
              </div>
            </div>
          </div>
          <div className={cn(heroBannerStyles.heroImageWrapper, usdtYieldPageStyles.heroImage)}>
            <picture>
              <source media="(max-width: 999px)" srcSet="/sites/pluang/pages/usdt-banner-image.webp" />
              <PageImage className={cn(heroBannerStyles.heroImage, usdtYieldPageStyles.heroBannerImage)} file="usdt-banner-image.webp" width={800} height={600} alt="Raih hingga 2,18% APR dari USDT kamu" />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
