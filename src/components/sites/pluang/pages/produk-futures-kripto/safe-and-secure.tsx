import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import cryptoFeaturesStyles from "./crypto-features.module.css";
import safeAndSecureStyles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={safeAndSecureStyles.container}>
        <div className={safeAndSecureStyles.itemLeft}>
          <h2 className={cn(safeAndSecureStyles.title, cryptoFeaturesStyles.whiteColor)}>Trading Crypto Futures Aman dan Berlisensi</h2>
        </div>
        <div className={safeAndSecureStyles.itemRight}>
          <div className={safeAndSecureStyles.imageWrapper}>
            <PageImage file="optionsSecurityIcon.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={cn(safeAndSecureStyles.description, cryptoFeaturesStyles.whiteColor)}>Derivatif Aset Keuangan Digital (Crypto Futures) difasilitasi oleh PT Bumi Santosa Cemerlang yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK). Transaksi difasilitasi oleh CFX dan dijamin oleh KKI.</div>
        </div>
      </div>
    </div>
  );
}
