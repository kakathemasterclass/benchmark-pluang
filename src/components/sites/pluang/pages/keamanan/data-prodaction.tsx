import { PageImage } from "../../shared/page-image";
import styles from "./data-prodaction.module.css";

export function DataProdaction() {
  return (
    <div className="body-container" id="perlindungan-data">
      <div className={styles.container}>
        <div className={styles.textContent}>
          <div className={styles.heading}>Perlindungan data menjadi prioritas kami</div>
          <div className={styles.subtitle}>Aplikasi Pluang bersertifikat ISO (ISO/IEC 27001:2022) yang memenuhi standar proses kualitas sebagaimana didefinisikan oleh Organisasi Standar Internasional (ISO atau International Standards Organization) dalam Sistem Manajemen Keamanan Informasi (ISMS atau Information Security Management Systems). Dengan mematuhi ISO/IEC 27001, Pluang telah menerapkan sistem operasional manajemen risiko terkait keamanan data pengguna. Hal ini memastikan bahwa seluruh data pengguna Pluang aman dari kejahatan dan risiko siber, serta dijamin terlindungi.</div>
        </div>
        <div className={styles.imageWrapper}>
          <PageImage file="isoIconSafety.webp" width={240} height={240} alt="Platform Pluang - investasi kripto, saham, dan emas" />
        </div>
      </div>
    </div>
  );
}
