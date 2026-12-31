import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { HighlightIcon, MobileIcon } from "../../shared/page-icons";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import financialSuperAppStyles from "../../shared/styles/financial-super-app.module.css";

const HIGHLIGHTS = [
  { span: "Mulai dari Rp10.000 — akses 2.000+ aset mulai dari saham, crypto, hingga komoditas" },
  { span: "Fitur lengkap dan tools trading untuk berbagai kebutuhan" },
  { span: "Berizin dan diawasi oleh OJK, Bappebti, dan Bank Indonesia" },
];

export function FinancialSuperApp() {
  return (
    <section className={financialSuperAppStyles.container} style={{ "--section-bg": "url(\"/sites/pluang/pages/footerSuperWeb.webp\")" } as CSSProperties}>
      <div className={financialSuperAppStyles.content}>
        <div className={financialSuperAppStyles.phone}>
          <PageImage className={financialSuperAppStyles.phoneImage} file="watchlistPhone.webp" width={284} height={346} fit="none" />
        </div>
        <div className={financialSuperAppStyles.copy}>
          <h2 className={financialSuperAppStyles.title}>{"Investasi dan Trading dengan "}<br />Financial Super App Indonesia</h2>
          <ul className={financialSuperAppStyles.highlights}>
            {HIGHLIGHTS.map((item, index) => (
              <li key={index} className={financialSuperAppStyles.highlight}>
                <div className={financialSuperAppStyles.highlightIcon}><HighlightIcon style={{ display: "block" }} /></div>
                <span>{item.span}</span>
              </li>
            ))}
          </ul>
          <div className={financialSuperAppStyles.downloadWrapper}>
            <div className={financialSuperAppStyles.buttonWrapper}>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <button className={cn(customButtonStyles.button, financialSuperAppStyles.mobileButton)} type="button">Download App<MobileIcon style={{ display: "block" }} /></button>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, financialSuperAppStyles.desktopButton)}>Download App<MobileIcon style={{ display: "block" }} /></DownloadButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
