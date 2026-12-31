import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import webFooterBannerStyles from "../../shared/styles/web-footer-banner.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function WebFooterBanner() {
  return (
    <div className={webFooterBannerStyles.bannerContainer} style={{ backgroundColor: "featureTraders" }}>
      <PageImage className={webFooterBannerStyles.bannerImageMobile} file="pluangPlusDownloadMobile.webp" width={696} height={453} alt="banner-footer" />
      <PageImage className={webFooterBannerStyles.bannerImageDesktop} file="downloadBannerTable.webp" width={696} height={453} alt="banner-footer" />
      <div className={webFooterBannerStyles.contentWrapper}>
        <h4 className={webFooterBannerStyles.typographyH4}>{"Trading dan Investasi dengan Super App Investasi "}<b>#1</b></h4>
        <div className={webFooterBannerStyles.bannerBtn}>
          <div className={webFooterBannerStyles.ctaHolder}>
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
      </div>
    </div>
  );
}
