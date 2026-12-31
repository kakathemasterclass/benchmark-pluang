import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "../../shared/styles/transparent-pricing.module.css";

const CARD_LINKS = [
  {
    href: "/fitur/nikmati-biaya",
    image: "cryptoTransparentFees.webp",
    itemTitle: "Bebas Biaya Transaksi",
    itemDescription: "Transaksi Aset Kripto dengan harga terjamin selama 6 detik tanpa biaya tambahan.",
  },
  {
    href: "/produk/pluang-crypto/batas-transaksi",
    image: "CryptoTransactionLimit.webp",
    itemTitle: "Batas Transaksi",
    itemDescription: "Investasi dan transaksi Aset Kripto favoritmu mulai dari Rp5.000 hingga Rp500 juta per transaksi.",
  },
];

export function TransparentPricing() {
  return (
    <div className={cn("body-container", styles.wrapper)}>
      <div className={styles.cardContainer}>
        <div className={styles.leftCard}>
          <div className={styles.card}>
            <PageImage className={styles.mainImage} file="transparentPricing.webp" width={120} height={120} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
            <h2 className={styles.cardTitle}>Biaya Transparan</h2>
          </div>
        </div>
        <div className={styles.rightSection}>
          {CARD_LINKS.map((item, index) => (
            <PageLink key={index} className={styles.cardLink} href={item.href}>
              <div className={styles.itemCard}>
                <PageImage className={styles.itemImage} file={item.image} width={48} height={48} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                <div className={styles.itemContent}>
                  <div className={styles.itemTitle}>{item.itemTitle}</div>
                  <div className={styles.itemDescription}>{item.itemDescription}</div>
                </div>
                <div className={styles.itemLink}>
                  <div className={styles.linkText}>Pelajari lebih lanjut</div>
                  <PageImage className={styles.arrowIcon} file="rightArrowPurple.webp" width={8} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </div>
              </div>
            </PageLink>
          ))}
        </div>
      </div>
    </div>
  );
}
