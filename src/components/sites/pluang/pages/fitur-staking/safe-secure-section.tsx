import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import stakingPageStyles from "./staking-page.module.css";
import safeSecureSectionStyles from "./safe-secure-section.module.css";

export function SafeSecureSection() {
  return (
    <div className="body-container">
      <div className={safeSecureSectionStyles.safeSecureSection}>
        <div className={safeSecureSectionStyles.safeSecureIcon}>
          <PageImage file="safeSecureStakingIcon.webp" width={200} height={200} alt="Investasi Aset Crypto Aman dan Berlisensi" />
        </div>
        <div className={safeSecureSectionStyles.safeSecureContent}>
          <div className={cn(safeSecureSectionStyles.safeSecureTitle, stakingPageStyles.whiteColor)}>Investasi Aset Crypto Aman dan Berlisensi</div>
          <div className={cn(safeSecureSectionStyles.safeSecureDescription, stakingPageStyles.whiteColor)}>Aset Crypto oleh PT Bumi Santosa Cemerlang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK). Seluruh transaksi Aset Crypto tercatat di Central Finansial X (CFX) dan Kliring Komoditi Indonesia (KKI).</div>
        </div>
      </div>
    </div>
  );
}
