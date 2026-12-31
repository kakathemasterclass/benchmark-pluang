import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { MobileIcon } from "../../shared/page-icons";
import bannerStyles from "./banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function BannerSection() {
  return (
    <div className={bannerStyles.banner}>
      <div className={bannerStyles.mobileBanner}>
        <h1>Mulai Investasi Saham Indonesia di Pluang</h1>
        <p>Trading BBCA, BBRI, dan 950+ saham Indonesia lainnya dengan mudah.</p>
        <div className={bannerStyles.bannerDownloadBtn}>
          <div className={downloadButtonModalStyles.container}>
            <div className={downloadButtonModalStyles.linkWrapper}>
              <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                <button className={cn(customButtonStyles.button, downloadButtonModalStyles.downloadButtonMobile)} type="button">Download App<MobileIcon style={{ display: "block" }} /></button>
              </PageLink>
              <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download App<MobileIcon style={{ display: "block" }} /></DownloadButton>
            </div>
          </div>
        </div>
        <PageImage file="smartphoneMobile.webp" width={486} height={1005} alt="Mulai Investasi Saham Indonesia di Pluang" />
      </div>
      <div className={bannerStyles.dektopBanner}>
        <div className={bannerStyles.bannerImage}>
          <PageImage className={bannerStyles.bannerImageDesktop} file="ImageAssets.webp" width={1440} height={575} alt="Mulai Investasi Saham Indonesia di Pluang" />
          <PageImage className={bannerStyles.bannerImageMobile} file="idss-banner-mobile.webp" width={834} height={528} alt="Mulai Investasi Saham Indonesia di Pluang" />
        </div>
        <div className={bannerStyles.bannerText}>
          <h1>Mulai Investasi Saham Indonesia di Pluang</h1>
          <p>Trading BBCA, BBRI, dan 950+ saham Indonesia lainnya dengan mudah.</p>
          <div className={bannerStyles.bannerDesktopDownloadBtn}>
            <div className={downloadButtonModalStyles.container}>
              <div className={downloadButtonModalStyles.linkWrapper}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <button className={cn(customButtonStyles.button, downloadButtonModalStyles.downloadButtonMobile)} type="button">Download App<MobileIcon style={{ display: "block" }} /></button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download App<MobileIcon style={{ display: "block" }} /></DownloadButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
