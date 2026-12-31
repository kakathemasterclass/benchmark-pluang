import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import taxReportPageStyles from "./tax-report-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import bannerBtnStyles from "../../shared/styles/banner-btn.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function TaxReportPage() {
  return (
    <div className={taxReportPageStyles.mainWrapper}>
      <div className={heroBannerStyles.heroWrapper}>
        <div className={cn(heroBannerStyles.heroContainer, taxReportPageStyles.heroContent)}>
          <div className={cn(heroBannerStyles.heroContent, taxReportPageStyles.contentWrapper)}>
            <h1 className={heroBannerStyles.heroTitle}>{"Panduan "}<span>pelaporan pajak</span></h1>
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
          <div className={cn(heroBannerStyles.heroImageWrapper, taxReportPageStyles.imageWrapper)}>
            <picture>
              <PageImage className={cn(heroBannerStyles.heroImage, taxReportPageStyles.heroImage)} file="TaxMainIcon.webp" width={800} height={600} alt="Panduan pelaporan pajak" />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
