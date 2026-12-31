import { PageImage } from "../../shared/page-image";
import styles from "./all-product.module.css";

const LIST_ITEMS = [
  { listItem: <>{"Transaksi pembelian: "}<span className={styles.taxBold}>Tidak dikenakan pajak</span></> },
  {
    listItem: <>{"Transaksi penjualan: "}<span className={styles.taxBold}>{"PPh final 0,1% dari nilai transaksi (sebelum biaya)*. "}</span>Pajak ini dipotong secara otomatis saat kamu menjual saham.</>,
  },
  {
    listItem: <>Dividen:<span className={styles.taxBold}>{" 10% dari total dividen*. "}</span>Dividen diterima dalam nilai kotor (gross). Pengguna bertanggung jawab untuk melaporkan dan menyetorkan pajaknya, kecuali jika dividen tersebut diinvestasikan kembali ke instrumen yang memenuhi syarat (seperti modal, efek, simpanan bank, atau investasi sektor riil) di Indonesia selama minimal 3 tahun.**</>,
  },
];

export function AllProduct() {
  return (
    <div className="body-container">
      <div className={styles.heading}>Emas Digital, Aset Crypto, Reksa Dana, dan Saham ID</div>
      <div className={styles.tableHeader}>
        <div className={styles.headerLabel}>Produk</div>
        <div className={styles.headerLabel}>Tarif Pajak</div>
      </div>
      <div className={styles.productRow}>
        <div className={styles.productInfo}>
          <PageImage className={styles.productIcon} file="goldIconTax.webp" width={64} height={64} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          <span className={styles.productName}>Emas Digital</span>
        </div>
        <div className={styles.taxCell}>
          <span className={styles.taxDescription}>
            Semua keuntungan modal dari penjualan emas digital di aplikasi Pluang dikenakan pajak dan menjadi tanggung jawab masing-masing individu untuk melaporkannya.
            <span className={styles.taxBold} />
            {" "}
          </span>
        </div>
      </div>
      <div className={styles.productRow}>
        <div className={styles.productInfo}>
          <PageImage className={styles.productIcon} file="cryptoIconTax.webp" width={64} height={64} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          <span className={styles.productName}>Aset Crypto</span>
        </div>
        <div className={styles.taxCell}>
          <span className={styles.taxDescription}>
            {"Pajak akan dikenakan pada setiap transaksi jual beli di Pluang. "}
            <span className={styles.taxBold} />
            {" "}
          </span>
          <div className={styles.descriptionList}>
            <span className={styles.listTitle}>Tarif pajak efektif yang akan dikenakan atas nilai transaksi Aset Crypto adalah sebagai berikut:</span>
            <ul>
              <li>
                <span className={styles.listItem}>
                  {"Transaksi pembelian: "}
                  <span className={styles.taxBold}>Tidak dikenakan pajak*</span>
                </span>
              </li>
              <li>
                <span className={styles.listItem}>
                  {"Transaksi penjualan: "}
                  <span className={styles.taxBold}>PPh 0,21%**</span>
                </span>
              </li>
            </ul>
            <span className={styles.footerNoteFirst}>*Berdasarkan PMK 50/2025.</span>
            <span className={styles.footerNote}>**Tarif pajak berdasarkan PPh Pasal 22.</span>
          </div>
        </div>
      </div>
      <div className={styles.productRow}>
        <div className={styles.productInfo}>
          <PageImage className={styles.productIcon} file="mutualFundsIconTax.webp" width={64} height={64} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          <span className={styles.productName}>Reksa Dana</span>
        </div>
        <div className={styles.taxCell}>
          <span className={styles.taxPercentage}>0%</span>
          <span className={styles.taxDescription}>
            {"Reksa Dana merupakan produk investasi dalam aset keuangan yang tidak dikenakan pajak atas keuntungan investasi. "}
            <span className={styles.taxBold}>{"Pasal 4 ayat (3) UU PPh "}</span>
            {" menjelaskan bahwa Reksa Dana atau pemegang Unit Penyertaan tidak dianggap sebagai objek pajak."}
          </span>
        </div>
      </div>
      <div className={styles.productRow}>
        <div className={styles.productInfo}>
          <PageImage className={styles.productIcon} file="IDStocksMenuIcon.webp" width={64} height={64} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          <span className={styles.productName}>Saham ID</span>
        </div>
        <div className={styles.taxCell}>
          <span className={styles.taxDescription}><span className={styles.taxBold} />{" "}</span>
          <div className={styles.descriptionList}>
            <span className={styles.listTitle}>{"Pajak dikenakan pada transaksi penjualan dan dividen. "}</span>
            <ul>
              {LIST_ITEMS.map((item, index) => (
                <li key={index}><span className={styles.listItem}>{item.listItem}</span></li>
              ))}
            </ul>
            <span className={styles.footerNoteFirst}>{"*Berdasarkan Pajak Penghasilan (PPh) Pasal 4 Ayat 2. "}</span>
            <span className={styles.footerNote}>**Berdasarkan UU Cipta Kerja.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
