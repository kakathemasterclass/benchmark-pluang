import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import usStockHoursMarketStyles from "./us-stock-hours-market.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import heroActionButtonsStyles from "../../shared/styles/hero-action-buttons.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, usStockHoursMarketStyles.heroSection)}>
      <div className={cn(heroBannerStyles.heroContainer, usStockHoursMarketStyles.heroContainer)}>
        <div className={cn(heroBannerStyles.heroContent, usStockHoursMarketStyles.heroContentSection)}>
          <div className={usStockHoursMarketStyles.captionCard}>24-Hour Market</div>
          <h1 className={cn(heroBannerStyles.heroTitle, usStockHoursMarketStyles.heroTitle)}>{"Pertama di Indonesia: Trading Saham AS "}<br /><span>24 Jam</span></h1>
          <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Trading Saham AS dan ETF kapan pun, di mana pun, sesuai keinginanmu.</p>
          <div className={heroActionButtonsStyles.actionButtonWrapper}>
            <div className={heroActionButtonsStyles.tradeButtonNeon}>
              <div className={signUpLoginStyles.signupLoginContainer}>
                <div className={signUpLoginStyles.signupLoginItem}>
                  <PageLink href="https://trade.pluang.com/login">
                    <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Go To Pluang Trade</button>
                  </PageLink>
                </div>
              </div>
            </div>
            <div className={heroActionButtonsStyles.downloadButtonNeon}>
              <div className={downloadButtonModalStyles.linkWrapperContainer}>
                <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                  <DownloadButton className={cn(customButtonStyles.button, downloadButtonModalStyles.outlineBtn)}>Download Pluang App</DownloadButton>
                </PageLink>
                <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download App</DownloadButton>
              </div>
            </div>
          </div>
        </div>
        <div className={cn(heroBannerStyles.heroImageWrapper, usStockHoursMarketStyles.heroImageSection)}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="etfUsStockHero.webp" width={800} height={600} alt="Pertama di Indonesia: Trading Saham AS 24 Jam" />
          </picture>
        </div>
      </div>
    </div>
  );
}
