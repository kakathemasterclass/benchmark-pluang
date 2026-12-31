import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import auraAiStyles from "./aura-ai.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function AuraAI() {
  return (
    <div className={auraAiStyles.heroSection}>
      <div>
        <PageImage className={auraAiStyles.mobileImage} file="heroMobile2.webp" width={324} height={653} alt="Banner Aura AI - Rasakan Pasar dengan Aura" />
      </div>
      <div className={auraAiStyles.contentWrapper}>
        <div className={auraAiStyles.contentContainer}>
          <div className={auraAiStyles.bullTitle}>Bull or Bear</div>
          <h1 className={auraAiStyles.heroTitle}>
            Sense the Market with
            <span>
              <PageImage file="auraStar.webp" width={61} height={61} alt="Ikon bintang Aura di Pluang" />
              Aura
            </span>
          </h1>
          <p className={auraAiStyles.heroDescription}>Temukan lebih banyak insight seputar teknikal, fundamental, dan tren pasar lainnya. Cukup satu ketukan, tanpa perlu prompt apa pun.</p>
          <div className={auraAiStyles.buttonHero}>
            <div className={downloadButtonModalStyles.linkWrapperContainer}>
              <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                <DownloadButton className={cn(customButtonStyles.button, downloadButtonModalStyles.outlineBtn)}>Baca Aura Sekarang</DownloadButton>
              </PageLink>
              <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Baca Aura Sekarang</DownloadButton>
            </div>
          </div>
        </div>
      </div>
      <div className={auraAiStyles.blackTransparent} />
    </div>
  );
}
