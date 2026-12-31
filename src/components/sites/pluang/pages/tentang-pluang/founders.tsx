import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./founders.module.css";

export function Founders() {
  return (
    <div className={styles.founderWrapper}>
      <div className={cn("body-container", styles.founderContainer)}>
        <div className={styles.title}>Tentang Pendiri Pluang</div>
        <div className={styles.mainContainer}>
          <div className={styles.contentSection}>
            <span className={styles.founderName}>Claudia Kolonas</span>
            <span className={styles.founderDescription}>Lulusan MBA Harvard yang memulai karier di agribisnis keluarga sebelum menemukan passion di dunia keuangan dan bergabung dengan Celebes Capital.</span>
            <span className={styles.founderDescription}>Awalnya, Claudia menempuh studi Biologi Molekuler di UCLA dengan beasiswa penelitian vaksin, Claudia sempat mempertimbangkan PhD sebelum akhirnya kembali ke Indonesia. Di sana, ia berperan dalam berbagai proyek keuangan besar, termasuk joint venture Manajemen Aset UOB dan beberapa exit strategis.</span>
            <span>Di Harvard, ia bertemu Richard—yang kemudian menjadi suami sekaligus Co-Founder Pluang.</span>
          </div>
          <div className={styles.imageSection}>
            <PageImage file="claudia_image.webp" width={400} height={400} alt="Pendiri Pluang - tim kepemimpinan platform trading teratas" />
          </div>
        </div>
      </div>
    </div>
  );
}
