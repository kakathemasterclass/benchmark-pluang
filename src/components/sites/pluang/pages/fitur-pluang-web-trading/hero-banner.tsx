import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import pluangWebTradingPageStyles from "./pluang-web-trading-page.module.css";
import heroBannerStyles from "../../shared/styles/hero-banner.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import signUpLoginStyles from "../../shared/styles/sign-up-login.module.css";

export function HeroBanner() {
  return (
    <div className={cn(heroBannerStyles.heroWrapper, pluangWebTradingPageStyles.heroBannerTrading)}>
      <div className={heroBannerStyles.heroContainer}>
        <div className={heroBannerStyles.heroContent}>
          <h1 className={heroBannerStyles.heroTitle}>
            {"Optimalkan "}
            <span className="title-light">{"trading dengan "}</span>
            <span className="title-hero">Pluang Web Trading</span>
          </h1>
          <p className={cn(heroBannerStyles.heroDescription, heroBannerStyles.descriptionMargin)}>Dengan Pluang Web Trading, kamu bisa menikmati benefit eksklusif dari TradingView secara gratis!</p>
          <div>
            <div className={signUpLoginStyles.signupLoginContainer}>
              <div className={signUpLoginStyles.signupLoginItem}>
                <PageLink href="https://trade.pluang.com/login">
                  <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, signUpLoginStyles.signupLoginButton)} type="button">Go To Pluang Trade</button>
                </PageLink>
              </div>
            </div>
          </div>
        </div>
        <div className={heroBannerStyles.heroImageWrapper}>
          <picture>
            <PageImage className={heroBannerStyles.heroImage} file="tradingHeroBanner.webp" width={800} height={600} alt="Optimalkan trading dengan Pluang Web Trading" />
          </picture>
        </div>
      </div>
    </div>
  );
}
