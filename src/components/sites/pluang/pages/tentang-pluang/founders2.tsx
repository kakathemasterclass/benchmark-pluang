import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./founders.module.css";

export function Founders2() {
  return (
    <div className={styles.founderWrapper}>
      <div className={cn("body-container", styles.founderContainer)}>
        <div className={cn(styles.mainContainer, styles.reverseContainer)}>
          <div className={styles.contentSection}>
            <span className={styles.founderName}>Richard Chua</span>
            <span className={styles.founderDescription}>Pengusaha berpengalaman yang mendirikan Talent100, bisnis pendidikan di Sydney, setelah meraih gelar ganda di Aktuaria dan Hukum UNSW. Dalam setahun, ia membawa bisnisnya mencapai EBITDA positif 7 digit.</span>
            <span className={styles.founderDescription}>Dengan minat besar pada strategi dan teknologi, Richard bekerja di Bain dan tim strategi eksekutif Google, menangani pertumbuhan bisnis YouTube, Google Cloud, dan Google Pay. Di Google Pay, ia melihat potensi fintech yang belum tergarap di pasar berkembang.</span>
            <span>Saat menempuh MBA di Harvard Business School, Richard bertemu Claudia dan memutuskan untuk pindah ke Indonesia untuk mendirikan Pluang dengan misi membuka akses investasi bagi seluruh masyarakat Indonesia.</span>
          </div>
          <div className={styles.imageSection}>
            <PageImage file="richard_Image.webp" width={400} height={400} alt="Pendiri Pluang - tim kepemimpinan platform trading teratas" />
          </div>
        </div>
      </div>
    </div>
  );
}
