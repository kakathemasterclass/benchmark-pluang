import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import indonesiaSahamPageStyles from "./indonesia-saham-page.module.css";
import safeAndSecureStyles from "../../shared/styles/safe-and-secure.module.css";

export function SafeAndSecure() {
  return (
    <div className="body-container">
      <div className={cn(safeAndSecureStyles.container, indonesiaSahamPageStyles.textCenter)}>
        <div className={safeAndSecureStyles.itemLeft}>
          <h2 className={safeAndSecureStyles.title}>Trading Saham Indonesia Aman dan Berlisensi</h2>
        </div>
        <div className={safeAndSecureStyles.itemRight}>
          <div className={cn(safeAndSecureStyles.imageWrapper, indonesiaSahamPageStyles.iconCenter)}>
            <PageImage file="safeIcon.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={safeAndSecureStyles.description}>Saham Indonesia (oleh PT Sarana Santosa Sejati sebagai Pialang Penerima Pesanan Efek Level II yang bekerja sama dengan PT Pluang Maju Sekuritas sebagai Mitra Pialang Penerima Pesanan Efek) berizin dan diawasi oleh OJK.</div>
        </div>
      </div>
    </div>
  );
}
