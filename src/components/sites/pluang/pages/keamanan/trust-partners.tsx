import { PageImage } from "../../shared/page-image";
import styles from "./trust-partners.module.css";

const GRID_ITEMS = [
  { image: "bcaIcon.webp", bankTitle: "Bank BCA" },
  { image: "cimbIcon.webp", bankTitle: "Bank CIMB Niaga" },
  { image: "inpcIcon.webp", bankTitle: "Bank Artha Graha Internasionsal" },
];

const DESCRIPTION_TEXTS = [
  {
    descriptionText: "Untuk produk Bappepti, Pluang memiliki rekening terpisah yang digunakan khusus untuk menampung dana pengguna dan hanya digunakan untuk transaksi pengguna. Semua rekening ini telah disetujui oleh Bappepti dan dilaporkan secara rutin secara harian, mingguan, dan bulanan. Semua rekening ini juga sepenuhnya terpisah dari rekening operasional Pluang.",
  },
  {
    descriptionText: "Untuk produk OJK (yaitu Reksa Dana), Pluang bekerja sama dengan PT Sarana Santosa Sejati yang memiliki izin APERD. Sebagai APERD, perseroan tidak menerima uang pengguna secara langsung, namun seluruh uang yang di-top up langsung diteruskan ke masing-masing Bank Kustodian yang bekerja sama dengan Manajer Investasi. Pengguna dapat mengacu pada Fund Fact Sheet dari masing-masing Reksa Dana untuk mengetahui mitra perbankan kustodian mana yang bekerja sama dengan Manajer Investasi.",
  },
  {
    descriptionText: "Untuk Aset Crypto, Pluang bekerja sama dengan PT Bumi Santosa Cemerlang yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK). Pluang memiliki rekening terpisah yang digunakan khusus untuk menampung dana pengguna dan hanya digunakan untuk transaksi pengguna. Semua rekening ini telah disetujui oleh OJK, serta dilaporkan secara rutin secara harian dan bulanan. Semua rekening ini juga sepenuhnya terpisah dari rekening operasional Pluang.",
  },
];

export function TrustPartners() {
  return (
    <div className="body-container" id="transaksi-dan-mitra-kustodian">
      <div>
        <div className={styles.headingMain}>Kami bekerja dengan mitra tepercaya</div>
        <div className={styles.subtitleMain}>Setiap kelas aset disimpan dengan aman di mitra kustodian berlisensi. Semua transaksi yang dilakukan melalui platform Pluang dijamin dan dikliringkan melalui masing-masing mitra.</div>
        <div className={styles.sectionWrapper}>
          <div className={styles.headingSection}>Bank Penyimpanan Margin Berlisensi</div>
          <div className={styles.subtitleSection}>Setoran individu yang dilakukan pengguna dipisahkan dari pengguna lain dan rekening operasional Pluang, serta ditempatkan di rekening bank penyimpan margin berlisensi milik lembaga kliring. Bank penyimpan margin berlisensi untuk menyimpan dana pengguna, antara lain:</div>
        </div>
        <div className={styles.gridContainer}>
          {GRID_ITEMS.map((item, index) => (
            <div key={index} className={styles.gridItem}>
              <div className={styles.bankItem}>
                <PageImage className={styles.bankIcon} file={item.image} width={60} height={60} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                <span className={styles.bankTitle}>{item.bankTitle}</span>
              </div>
            </div>
          ))}
          {DESCRIPTION_TEXTS.map((item, index) => (
            <div key={index} className={styles.descriptionText}>{item.descriptionText}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
