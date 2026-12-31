import { PageImage } from "../../shared/page-image";
import styles from "../../shared/styles/why-investment.module.css";

export function WhyInvestment() {
  return (
    <div className="body-container">
      <h2 className={styles.heading}>Kenapa Investasi Aset Crypto di Pluang?</h2>
      <div className={styles.cardsSection}>
        <div className={styles.card}>
          <PageImage className={styles.cardMedia} file="cryptoUsp1.webp" width={120} height={120} alt="access" />
          <div className={styles.cardContent}>
            <div className={styles.cardTitle}>Temukan 620+ Aset Crypto</div>
            <div className={styles.cardDescription}>Beli dan jual 620+ Aset Crypto populer, seperti BTC, ETH, SOL, PEPE, WIF, dan altcoin lainnya dengan pair IDR ataupun USD/USDT mulai dari Rp10.000.</div>
          </div>
        </div>
        <div className={styles.card}>
          <PageImage className={styles.cardMedia} file="advanceOrder.webp" width={120} height={120} alt="gurantee" />
          <div className={styles.cardContent}>
            <div className={styles.cardTitle}>Banyak Tipe Order Tersedia</div>
            <div className={styles.cardDescription}>Pilih antara Order Instan* untuk mengurangi kemungkinan slippage dan Advanced Order (Limit, Stop, dan Stop Limit Order) untuk mengeksekusi strategi trading kamu.</div>
            <div className={styles.cardSecondDescription}>*Harga terkunci selama 6 detik, tetapi bisa bervariasi tergantung pada kondisi pasar. Harga terkunci tidak berlaku untuk Advanced Order (Limit, Stop, and Stop Limit Order).</div>
          </div>
        </div>
        <div className={styles.card}>
          <PageImage className={styles.cardMedia} file="cryptoUsp3.webp" width={120} height={120} alt="secure" />
          <div className={styles.cardContent}>
            <div className={styles.cardTitle}>Transfer Aman</div>
            <div className={styles.cardDescription}>Pluang bekerja sama dengan Fireblocks, salah satu penyedia penyimpanan aset digital terbesar dan teraman, untuk memfasilitasi transfer Crypto.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
