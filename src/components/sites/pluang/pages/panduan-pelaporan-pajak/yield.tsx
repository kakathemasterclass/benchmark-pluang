import { PageImage } from "../../shared/page-image";
import styles from "./yield.module.css";

const DESCRIPTIONS = [
  {
    description: "Keuntungan yang diperoleh dari transaksi Saham AS, Options, dan Crypto Futures, serta bunga yang dihasilkan dari Yield USD, Reward IDR, dan Staking dikenakan pajak berdasarkan kategori Pajak Penghasilan (PPh) Pasal 17. Nasabah Pluang dapat melakukan pelaporan pajak sesuai dengan peraturan perpajakan yang berlaku.",
  },
  {
    description: "Pencairan dividen yang sudah dikurangi pajak dividen di negara asal sebesar 15 persen dilaporkan sebagai bagian dari penambahan penghasilan nasabah dalam pelaporan pajak sesuai dengan peraturan perpajakan yang berlaku.",
  },
  {
    description: "Transaksi Options Saham AS dan Crypto Futures juga dikenakan PPN sebesar 12%*, yang diterapkan pada biaya transaksi Pluang, biaya Jakarta Futures Exchange (JFX), dan biaya Central Finansial X (CFX). Harap dicatat bahwa tidak ada PPN untuk transaksi Saham AS, Yield USD, atau Reward IDR.",
  },
];

export function Yield() {
  return (
    <div className={styles.sectionWrapper}>
      <div className="body-container">
        <div className={styles.container}>
          <div className={styles.content}>
            <div className={styles.heading}>Saham AS, Yield USD, Reward IDR, Options, dan Crypto Futures</div>
            {DESCRIPTIONS.map((item, index) => (
              <div key={index} className={styles.description}>{item.description}</div>
            ))}
            <div className={styles.noteWrapper}>
              <span className={styles.note}>*Tarif PPN untuk biaya transaksi Options, biaya transaksi Crypto Futures, biaya JFX, dan biaya CFX adalah 12%, dihitung dengan rumus: nilai biaya x 11/12 x 12%, sesuai dengan PMK 131/2024. Perhitungan ini membuat tarif akhir PPN menjadi 11%.</span>
            </div>
          </div>
          <div className={styles.imageWrapper}>
            <PageImage className={styles.icon} file="USStockIcon.webp" width={120} height={120} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
        </div>
      </div>
    </div>
  );
}
