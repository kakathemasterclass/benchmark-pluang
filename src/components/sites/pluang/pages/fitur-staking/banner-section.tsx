import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageLink } from "../../shared/page-link";
import { MobileIcon } from "../../shared/page-icons";
import bannerStyles from "./banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function BannerSection() {
  return (
    <div className={bannerStyles.bannerWrapper}>
      <div className={bannerStyles.bannerContent}>
        <div className={bannerStyles.earnUpTo}>Raih hingga</div>
        <h1>11,3% APR dengan Staking</h1>
        <p>Tingkatkan pertumbuhan portofolio crypto dengan reward Staking.</p>
        <div className={downloadButtonModalStyles.container}>
          <div className={downloadButtonModalStyles.linkWrapper}>
            <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://pluang.onelink.me/jTjO/r3u1o2m4" target="_blank">
              <button className={cn(customButtonStyles.button, bannerStyles.heroActionButton)} type="button">Stake Sekarang<MobileIcon style={{ display: "block" }} /></button>
            </PageLink>
            <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, bannerStyles.heroActionButtonPc)}>Stake Sekarang<MobileIcon style={{ display: "block" }} /></DownloadButton>
          </div>
        </div>
      </div>
    </div>
  );
}
