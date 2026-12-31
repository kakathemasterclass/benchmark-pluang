import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import komoditasPageStyles from "./komoditas-page.module.css";
import safeAndSecureStyles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={safeAndSecureStyles.container}>
        <div className={safeAndSecureStyles.itemLeft}>
          <h2 className={cn(safeAndSecureStyles.title, komoditasPageStyles.whiteColor)}>{"Trading Komoditas Aman dan Berlisensi "}</h2>
        </div>
        <div className={safeAndSecureStyles.itemRight}>
          <div className={safeAndSecureStyles.imageWrapper}>
            <PageImage file="cciSecurity.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={cn(safeAndSecureStyles.description, komoditasPageStyles.whiteColor)}>Commodity Trading (oleh PT PG Berjangka sebagai Pialang Berjangka) berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti). Seluruh transaksi dicatat oleh Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).</div>
        </div>
      </div>
    </div>
  );
}
