import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./explore.module.css";

export function Explore() {
  return (
    <div className={styles.exploreSection}>
      <div className={styles.containerExplore}>
        <div className={styles.absolute}>
          <PageImage file="exploreEtfBg.webp" width={502} height={631} alt="Platform Pluang - investasi kripto, saham, dan emas" />
        </div>
        <div className={styles.contentExplore}>
          <div className={styles.title}>Jelajahi lebih dalam tentang Saham AS di Pluang</div>
          <PageLink href="/produk/pluang-us-stocks">Pelajari Lebih Lanjut</PageLink>
        </div>
      </div>
    </div>
  );
}
