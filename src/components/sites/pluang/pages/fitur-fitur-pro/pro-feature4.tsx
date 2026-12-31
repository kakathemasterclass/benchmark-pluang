import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageLink } from "../../shared/page-link";
import { TradeButton } from "../../shared/trade-button";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import proFeatureStyles from "./pro-feature.module.css";
import signupLogoutButtonStyles from "./signup-logout-button.module.css";

export function ProFeature4() {
  return (
    <section className={proFeatureStyles.proFooterBanner} style={{ backgroundImage: "url(\"/sites/pluang/pages/pluangProFtrBg.webp\")" }}>
      <div className={proFeatureStyles.proFooterBannerContainer}>
        <div className={proFeatureStyles.proFooterBannerTitle}>{"Trading dan Investasi dengan "}<br />{"Super App Investasi "}<b>#1</b></div>
        <div className={signupLogoutButtonStyles.container}>
          <div className={signupLogoutButtonStyles.item}>
            <TradeButton className={signupLogoutButtonStyles.tradeButton}>Trading di Web</TradeButton>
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
    </section>
  );
}
