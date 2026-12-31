import { PageImage } from "../../shared/page-image";
import styles from "./staking-usp-section.module.css";

const CARDS = [
  {
    image: "staking-usp-1.webp",
    title: "Reward otomatis, tanpa repot",
    description: "Dengan staking, aset crypto yang kamu simpan bisa menghasilkan reward secara otomatis.",
  },
  { image: "staking-usp-2.webp", title: "APR tertinggi di pasar", description: "Nikmati beberapa APR tertinggi yang tersedia." },
  {
    image: "staking-usp-3.webp",
    title: "Potensi reward tanpa batas",
    description: "Tidak ada potongan atau batasan jumlah. Stake berapa pun dan nikmati reward-nya.",
  },
  {
    image: "staking-usp-4.webp",
    title: "Reward jelas dan transparan",
    description: "Reward yang kamu terima sesuai dengan yang ditampilkan, tanpa sistem atau syarat tambahan.",
  },
];

export function StakingUspSection() {
  return (
    <div className="body-container">
      <div className={styles.cards}>
        {CARDS.map((item, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.icon} aria-hidden={true}>
              <PageImage className={styles.iconImage} file={item.image} width={80} height={80} />
            </div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
