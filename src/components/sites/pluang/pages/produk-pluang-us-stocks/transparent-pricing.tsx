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
            <h2 className={styles.cardTitle}>Transparent Pricing</h2>
          </div>
        </div>
        <div className={styles.rightSection}>
          <PageLink className={styles.cardLink} href="/biaya/us-stocks">
            <div className={styles.itemCard}>
              <PageImage className={styles.itemImage} file="usStock.webp" width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.itemContent}>
                <div className={styles.itemTitle}>Biaya Transaksi Rendah</div>
                <div className={styles.itemDescription}>Mulai trading Saham AS dengan 0% biaya transaksi selama 30 hari. Biaya rendah mulai 0.20% setelah itu.</div>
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
