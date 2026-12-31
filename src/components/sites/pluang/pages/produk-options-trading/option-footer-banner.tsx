import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import optionFooterBannerStyles from "./option-footer-banner.module.css";

export function OptionFooterBanner() {
  return (
    <div className={optionFooterBannerStyles.footerWrapper}>
      <div className={cn(optionFooterBannerStyles.journeyLine, optionFooterBannerStyles.leftLine)}>
        <PageImage file="benifitsLineLeft.webp" width={514} height={356} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </div>
      <div className={cn(optionFooterBannerStyles.journeyLine, optionFooterBannerStyles.rightLine)}>
        <PageImage file="benifitsLineRight.webp" width={514} height={356} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </div>
      <div className={optionFooterBannerStyles.container}>
        <div className={optionFooterBannerStyles.title}>Mulai Options Trading di Pluang dan nikmati benefit eksklusif</div>
        <div className={optionFooterBannerStyles.footerContent}>
          <div className={optionFooterBannerStyles.cardContent}>
            <PageImage file="tradeFeeIcon.webp" width={60} height={36} alt="Platform Pluang - investasi kripto, saham, dan emas" />
            <div className={optionFooterBannerStyles.cardTitle}>Bebas biaya transaksi*</div>
          </div>
        </div>
        <div className={optionFooterBannerStyles.optionsFooter}>
          <div className={optionFooterBannerStyles.downloadButtonWrapper}>
            <div className={downloadButtonModalStyles.container}>
              <div className={downloadButtonModalStyles.linkWrapper}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://pluang.onelink.me/jTjO/r3u1o2m4" target="_blank">
                  <button className={cn(customButtonStyles.button, downloadButtonModalStyles.downloadButtonMobile)} type="button">Download App</button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download App</DownloadButton>
              </div>
            </div>
          </div>
          <div className={optionFooterBannerStyles.termsWrapper}>
            <span className={optionFooterBannerStyles.termsText}>
              {"*S&K berlaku. "}
              <span className={optionFooterBannerStyles.termsText}>
                <PageLink className={optionFooterBannerStyles.termsLink} href="/biaya/options">Pelajari lebih lanjut</PageLink>
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
