import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./pro-feature.module.css";

export function ProFeature2() {
  return (
    <section className={styles.uplavelTrading}>
      <div className={styles.uplavelTradingContainer}>
        <div className={styles.uplavelTradingContent}>
          <div className={styles.uplavelTradingTitle}>Optimalkan peluang trading dengan Pluang Web Trading</div>
          <div className={styles.uplavelTradingDescription}>Dengan Pluang Web Trading, kamu bisa menikmati benefit eksklusif dari TradingView secara gratis di web!</div>
          <div className={styles.uplavelTradingActions}>
            <PageLink className={cn(styles.uplavelTradingBtn, styles.uplavelTradingBtnPrimary)} href="https://trade.pluang.com">Coba Sekarang</PageLink>
            <PageLink className={cn(styles.uplavelTradingBtn, styles.uplavelTradingBtnSecondary)} href="/fitur/pluang-web-trading">Lihat Detail</PageLink>
          </div>
          <div className={styles.uplavelTradingBannerWrap}>
            <PageImage file="uplevelTradeImage.webp" width={1038} height={599} alt="Informasi trading di platform Pluang" />
          </div>
        </div>
        <div className={styles.uplavelTradingGlow}>
          <PageImage file="blueglow.webp" width={1440} height={991} alt="Informasi trading di platform Pluang" />
        </div>
      </div>
    </section>
  );
}
