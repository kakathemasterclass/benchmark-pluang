import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./small-steps-section.module.css";

export function SmallStepsSection() {
  return (
    <div className={styles.gradientBackground}>
      <div className={cn("body-container", styles.stepSection)}>
        <div className={styles.smallSteps}>
          <div className={styles.heading}>Bersama Pluang, jutaan jejak berarti telah diambil</div>
          <div className={styles.description}>Hari ini bukan soal mengejar mimpi besar. Ini soal memanfaatkan peluang kecil secara konsisten untuk membangun masa depan lebih baik. Setiap langkah kecil membuka jalan untuk esok.</div>
        </div>
        <div className={styles.smallStepsBanner}>
          <PageImage className={styles.img} file="small-step.webp" width={1144} height={400} alt="Hari ini bukan soal mengejar mimpi besar. Ini soal memanfaatkan peluang kecil secara konsisten untuk membangun masa depan lebih baik. Setiap langkah kecil membuka jalan untuk esok." />
        </div>
      </div>
    </div>
  );
}
