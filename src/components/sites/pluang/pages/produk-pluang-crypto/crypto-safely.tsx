import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import cryptoSafelyStyles from "./crypto-safely.module.css";

export function CryptoSafely() {
  return (
    <div className={cryptoSafelyStyles.container}>
      <div className={cryptoSafelyStyles.leftIllustration}>
        <PageImage className={cryptoSafelyStyles.illustrationImage} file="cryptoOrbitBanner1.webp" width={100} height={100} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </div>
      <div className={cryptoSafelyStyles.content}>
        <div className={cryptoSafelyStyles.contentContainer}>
          <h2 className={cryptoSafelyStyles.title}>
            <span className={cryptoSafelyStyles.titleHighlight}>{"Transfer  "}</span>
            Aset Crypto Aman dan Praktis!
          </h2>
          <div className={cryptoSafelyStyles.description}>Kirim dan terima Aset Crypto kapan pun dan di mana pun! Terima Aset Crypto tanpa biaya dan nikmati transfer token populer seperti BTC, ETH, FIL, ONT, dan XVS antar platform melalui jaringan BSC mulai dari Rp6.300.</div>
          <PageLink href="/produk/pluang-crypto/fees">
            <button className={cn(customButtonStyles.button, customButtonStyles.buttonSmallMobile, cryptoSafelyStyles.button)} type="button">Lihat Token</button>
          </PageLink>
        </div>
      </div>
      <div className={cryptoSafelyStyles.rightIllustration}>
        <PageImage className={cryptoSafelyStyles.illustrationImage} file="cryptoOrbitBanner2.webp" width={100} height={100} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </div>
      <div className={cryptoSafelyStyles.mobileIllustration}>
        <PageImage className={cryptoSafelyStyles.mobileImage} file="tabOrbitImage.webp" width={100} height={100} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </div>
    </div>
  );
}
