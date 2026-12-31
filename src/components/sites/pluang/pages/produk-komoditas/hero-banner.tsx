import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { DownloadButton } from "../../shared/download-button";
import { PageLink } from "../../shared/page-link";
import { MobileIcon } from "../../shared/page-icons";
import komoditasPageStyles from "./komoditas-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, komoditasPageStyles.bannerBackgroundColor)}>
      <div className={cn(heroBannerStyles.heroContainer, komoditasPageStyles.cciHeroContainer)}>
        <div className={cn(heroBannerStyles.heroContent, komoditasPageStyles.bannerContentSection)}>
          <h1 className={heroBannerStyles.heroTitle}>Trading Komoditas di Pluang</h1>
          <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Nikmati biaya transaksi 0%* untuk emas, perak, dan minyak mentah dengan leverage hingga 100x.</p>
          <div className={komoditasPageStyles.termsApply}>
            {"S&K berlaku.  "}
            <PageLink href="/tnc/commodities-0-percent">Pelajari lebih lanjut</PageLink>
          </div>
          <div>
            <div className={downloadButtonModalStyles.linkWrapperContainer}>
              <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                <button className={cn(customButtonStyles.button, komoditasPageStyles.tradeBtnMobile)} type="button">Trading Sekarang<MobileIcon style={{ display: "block" }} /></button>
              </PageLink>
              <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, komoditasPageStyles.neonTradeBtn)}>Trading Sekarang<MobileIcon style={{ display: "block" }} /></DownloadButton>
            </div>
          </div>
          <div className={komoditasPageStyles.regulatedBox}>
            <div className={komoditasPageStyles.licenseTitle}>Berizin dan diawasi oleh</div>
            <PageImage file="licenseCciIcon.webp" width={390} height={36} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
        </div>
        <div className={cn(heroBannerStyles.heroImageWrapper, komoditasPageStyles.bannerImageSection)}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="cciHeroImage.webp" width={800} height={600} alt="Trading Komoditas di Pluang" />
          </picture>
        </div>
      </div>
    </div>
  );
}
