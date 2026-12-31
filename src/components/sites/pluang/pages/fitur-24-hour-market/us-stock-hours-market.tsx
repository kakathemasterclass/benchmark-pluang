import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import usStockHoursMarketStyles from "./us-stock-hours-market.module.css";
import safeAndSecureStyles from "../../shared/styles/safe-and-secure.module.css";

export function UsStockHoursMarket() {
  return (
    <div className={usStockHoursMarketStyles.safeSecureWrapper}>
      <div className={safeAndSecureStyles.container}>
        <div className={safeAndSecureStyles.itemLeft}>
          <h2 className={cn(safeAndSecureStyles.title, usStockHoursMarketStyles.safeSecure)}>Trading Saham AS Aman dan Berlisensi</h2>
        </div>
        <div className={safeAndSecureStyles.itemRight}>
          <div className={safeAndSecureStyles.imageWrapper}>
            <PageImage file="usStockSecurity.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={cn(safeAndSecureStyles.description, usStockHoursMarketStyles.safeSecure)}>Saham AS dan ETF (oleh PT PG Berjangka yang memiliki izin sebagai Perantara Pedagang Derivatif Keuangan yang diawasi oleh Otoritas Jasa Keuangan (OJK) untuk produk derivatif keuangan dengan aset dasar berupa Efek) dieksekusi melalui mekanisme PALN (Penyaluran Amanat Luar Negeri), dimana setiap amanat nasabah diteruskan ke bursa luar negeri, dan bukan CFD (Contract for Difference).</div>
          <PageLink className={safeAndSecureStyles.link} href="/keamanan" target="_blank">
            <div className={safeAndSecureStyles.learnMore}>Pelajari lebih lanjut</div>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
