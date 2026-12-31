import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "../../shared/styles/transparent-pricing.module.css";

export function TransparentPricing() {
  return (
    <div className={cn("body-container", styles.wrapper)}>
      <div className={cn(styles.cardContainer, styles.singleItem)}>
        <div className={styles.leftCard}>
          <div className={styles.card}>
            <PageImage className={styles.mainImage} file="transparentPricing.webp" width={120} height={120} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
            <h2 className={styles.cardTitle}>Biaya Transparan</h2>
          </div>
        </div>
        <div className={styles.rightSection}>
          <PageLink className={styles.cardLink} href="/biaya/mutual-funds">
            <div className={styles.itemCard}>
              <PageImage className={styles.itemImage} file="zeroMfPercentage.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.itemContent}>
                <div className={styles.itemTitle}>Minimum investasi yang terjangkau dan biaya yang transparan</div>
                <div className={styles.itemDescription}>Dapatkan hasil yang lebih tinggi dibandingkan tabungan atau deposito tanpa biaya tambahan.</div>
              </div>
              <div className={styles.itemLink}>
                <div className={styles.linkText}>Pelajari lebih lanjut</div>
                <PageImage className={styles.arrowIcon} file="rightArrowPurple.webp" width={8} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
              </div>
            </div>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
