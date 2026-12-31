import { PageImage } from "../../shared/page-image";
import styles from "./our-missions.module.css";

const MISSION_CONTAINERS = [
  {
    missionTitle: "Mengubah Cara Kelola Finansial ",
    missionDescription: "Kami hadir melalui satu aplikasi all-in-one untuk memudahkan siapa pun untuk #BukaPluang finansialmu. ",
  },
  {
    missionTitle: "Investasi Multi Aset Kini Lebih Mudah ",
    missionDescription: "Menyederhanakan proses diversifikasi portofolio untuk membantu pengguna pemula berkembang menjadi investor dan trader yang lebih berpengalaman.",
  },
  {
    missionTitle: "Fitur Analisis Canggih",
    missionDescription: "Kami membantu pengguna agar dapat mengambil keputusan investasi yang cerdas dan tepat.",
  },
  {
    missionTitle: "Tepercaya & Transparan",
    missionDescription: "Diawasi oleh regulator terkait, bersertifikasi ISO, berkomitmen menjaga stabilitas sistem hingga 99,9%, memastikan transparansi dan menjamin pelayanan pelanggan terbaik.",
  },
];

export function OurMissions() {
  return (
    <div className="body-container">
      <div className={styles.gridContainer}>
        <div className={styles.gridItemLeft}>
          <div className={styles.missionHeading}>
            <span className={styles.headingText}>Misi Kami</span>
            <PageImage file="ourMissionIcon.webp" width={320} height={320} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
        </div>
        <div className={styles.gridItemRight}>
          {MISSION_CONTAINERS.map((item, index) => (
            <div key={index} className={styles.missionContainer}>
              <span className={styles.missionTitle}>{item.missionTitle}</span>
              <span className={styles.missionDescription}>{item.missionDescription}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
