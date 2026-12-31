import { TitleLeadIcon } from "./icons";
import styles from "./news-listing-page.module.css";

export function NewsListingPage() {
  return (
    <div className={styles.section}>
      <div className={styles.headerSection}>
        <div className={styles.title}>
          <span className={styles.titleLead}>
            {"Ikuti berita terkini lebih mudah dengan "}
            <span className={styles.titleLeadIcon}>
              <div className={styles.titleLeadIconSvg}><TitleLeadIcon style={{ display: "block" }} /></div>
            </span>
            Aura AI
          </span>
        </div>
      </div>
    </div>
  );
}
