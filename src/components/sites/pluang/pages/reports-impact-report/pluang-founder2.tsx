import { PageImage } from "../../shared/page-image";
import styles from "./pluang-founder.module.css";

export function PluangFounder2() {
  return (
    <div className="body-container">
      <div className={styles.heading}>Surat dari Pendiri Pluang</div>
      <div className={styles.founder}>
        <div className={styles.founderSectionOne}>
          <div className={styles.founderOneContaint}>
            “Pro Features kami - mulai dari advanced order hingga leverage; dirancang untuk membantu pengguna bertransaksi dengan lebih percaya diri. Melihat bagaimana inovasi-inovasi ini berhasil menumbuhkan 7x lebih banyak Pro Trader dalam ekosistem kami hanya dalam setahun terakhir, sangatlah menginspirasi kami untuk terus maju. Ini menjadi bukti nyata bahwa fitur canggih dapat membuka peluang yang lebih luas.”
            <div className={styles.founderName}>Richard Chua<span>Pluang Co-Founder / Co-CEO</span></div>
          </div>
          <div className={styles.founderPic}>
            <PageImage file="founder-pic.webp" width={280} height={300} alt="FLASH_GAME" />
          </div>
        </div>
        <div className={styles.lineSection}>
          <div className={styles.horizontalLine} />
        </div>
        <div className={styles.founderSectionTwo}>
          <div className={styles.founderTwoContaint}>“Di balik setiap angka dalam Impact Report ini, ada jutaan kisah #BukaPluang. Lebih dari 12 juta orang Indonesia yang telah memulai perjalanan investasinya bersama Pluang menjadi inspirasi kami untuk melanjutkan misi membangun kekayaan lintas generasi dan bersama-sama menciptakan masa depan finansial yang lebih tangguh dan inklusif.”</div>
          <div className={styles.founderName}>Claudia Kolonas<span>Pluang Co-Founder / Co-CEO</span></div>
        </div>
      </div>
    </div>
  );
}
