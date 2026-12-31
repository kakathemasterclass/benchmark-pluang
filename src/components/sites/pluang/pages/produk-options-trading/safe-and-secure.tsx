import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import optionsPageStyles from "./options-page.module.css";
import safeAndSecureStyles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={safeAndSecureStyles.container}>
        <div className={safeAndSecureStyles.itemLeft}>
          <h2 className={cn(safeAndSecureStyles.title, optionsPageStyles.whiteColor)}>Options Trading Aman dan Berlisensi</h2>
        </div>
        <div className={safeAndSecureStyles.itemRight}>
          <div className={safeAndSecureStyles.imageWrapper}>
            <PageImage file="optionsSecurityIcon.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={cn(safeAndSecureStyles.description, optionsPageStyles.whiteColor)}>Options Trading difasilitasi oleh PT PG Berjangka yang berizin dan diawasi oleh OJK untuk produk derivatif keuangan dengan aset dasar berupa Efek. Transaksi dicatat pada JFX dan KBI. PT PG Berjangka juga bekerja sama dengan pialang luar negeri yang berlisensi dan diawasi oleh SEC dan OCC.</div>
        </div>
      </div>
    </div>
  );
}
