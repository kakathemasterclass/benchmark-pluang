import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./about-banner.module.css";

export function AboutBanner() {
  return (
    <div className={styles.bannerWrapper}>
      <div className={cn("section-container", styles.bannerContainer)}>
        <div className={styles.bannerContent}>
          <h1 className={styles.bannerHeading}>
            {"Platform multi aset untuk pengalaman "}
            <span>{"investasi "}<br />{" dan trading mudah dan nyaman"}</span>
          </h1>
          <p className={styles.bannerDescription}>Siapa pun dan di mana pun, kamu berhak mendapat kesempatan yang sama untuk membangun kesejahteraan finansial. Pluang hadir untuk menyederhanakan cara mengelola uang lewat fitur dan diversifikasi praktis.</p>
          <div className={styles.bannerImageWrapper}>
            <PageImage className={styles.bannerImage} file="aboutHeroBanner.webp" width={843} height={510} alt="Hero banner" />
          </div>
        </div>
      </div>
    </div>
  );
}
