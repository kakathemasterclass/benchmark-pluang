import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import feesStyles from "./fees.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function Fees() {
  return (
    <div className={cn(feesStyles.mainWrapper, feesStyles.wrapperPadding)}>
      <div className={cn(heroBannerStyles.heroWrapper, feesStyles.heroBanner)}>
        <div className={cn(heroBannerStyles.heroContainer, feesStyles.heroContent)}>
          <div className={cn(heroBannerStyles.heroContent, feesStyles.contentWrapper)}>
            <h1 className={cn(heroBannerStyles.heroTitle, feesStyles.heroTitle)}>Biaya Transaksi di Pluang</h1>
            <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Tidak ada biaya tersembunyi. Semua biaya terkait penarikan saldo dan trading.</p>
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
          <div className={cn(heroBannerStyles.heroImageWrapper, feesStyles.imageWrapper)}>
            <picture>
              <PageImage className={cn(heroBannerStyles.heroImage, feesStyles.heroImage)} file="feeBannerIcon.webp" width={800} height={600} alt="Biaya Transaksi di Pluang" />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
