import { PageImage } from "../../shared/page-image";
import styles from "./pro-feature.module.css";

const LIS = [
  { li: "Order flow yang dioptimalkan untuk trading" },
  { li: "Eksekusi trading dengan lebih cepat" },
  { li: "Pengalaman trading yang intuitif dan lancar dengan lag terendah" },
  { li: "Order book crypto untuk 100 koin pilihan untuk keputusan jual/beli yang optimal" },
  { li: "Menyatukan berbagai tools trading canggih dalam satu aplikasi" },
];

export function ProFeature3() {
  return (
    <section className={styles.faq}>
      <div className={styles.faqContainer}>
        <div className={styles.faqTitleWrap}>
          <div className={styles.faqTitle}>FAQ</div>
        </div>
        <div className={styles.faqList}>
          <details className={styles.faqItem}>
            <summary className={styles.faqSummary}>
              <span className={styles.faqSummaryTitle}>Apa itu Pro Features?</span>
              <span className={styles.faqSummaryIcon}>
                <PageImage file="chevronDownIcon.webp" width={24} height={24} alt="Dropdown icon" />
              </span>
            </summary>
            <div className={styles.faqDetails}>
              <div className={styles.faqContent}>
                Pluang yang berevolusi menjadi Pro membuat aplikasi ini kompatibel untuk trader handal dan pro. Pro Features berguna bagi para trader yang menganalisa pasar beberapa kali sehari.
                <br />
                <br />
                Pro Features menawarkan advanced trading tools di antaranya: multiple watchlist, predefined watchlist, advanced order dengan order flow yang dioptimalkan untuk trading, order book crypto, dan masih banyak lagi fitur yang memaksimalkan pengalaman trading-mu.
              </div>
            </div>
          </details>
          <details className={styles.faqItem}>
            <summary className={styles.faqSummary}>
              <span className={styles.faqSummaryTitle}>Apa saja yang diperoleh pada Pro Features?</span>
              <span className={styles.faqSummaryIcon}>
                <PageImage file="chevronDownIcon.webp" width={24} height={24} alt="Dropdown icon" />
              </span>
            </summary>
            <div className={styles.faqDetails}>
              <div className={styles.faqContent}>
                Pro Features menawarkan serangkaian kelebihan seperti berikut:
                <br />
                <ul>
                  {LIS.map((item, index) => (
                    <li key={index}>{item.li}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
          <details className={styles.faqItem}>
            <summary className={styles.faqSummary}>
              <span className={styles.faqSummaryTitle}>Fitur apa saja yang ditawarkan pada Pro Features?</span>
              <span className={styles.faqSummaryIcon}>
                <PageImage file="chevronDownIcon.webp" width={24} height={24} alt="Dropdown icon" />
              </span>
            </summary>
            <div className={styles.faqDetails}>
              <div className={styles.faqContent}>
                Berikut merupakan fitur-fitur yang ditawarkan Pro Features:
                <br />
                <ul>
                  <li>
                    <p><b>Multiple and Predefined Watchlist</b></p>
                    Kamu memiliki pilihan untuk membuat watchlist sendiri maupun menggunakan watchlist pilihan Pluang. Fitur ini dapat membantu kamu untuk menyeleksi peluang investasi secara cepat.
                  </li>
                  <br />
                  <li>
                    <p><b>Laporan Riwayat Transaksi</b></p>
                    Sekarang kamu dapat mengunduh laporan riwayat transaksimu di Pluang melalui aplikasi dan web.
                    <br />
                    Laporan riwayat transaksi akan membantumu untuk meninjau transaksi yang telah kamu lakukan selama periode waktu tertentu.
                  </li>
                  <br />
                  <li>
                    <p><b>Order flow yang dioptimalkan untuk trading</b></p>
                    {"Order flow yang disederhanakan pada aplikasi sehingga kamu dapat  mengeksekusi transaksi dengan lancar dalam satu halaman. Pembaruan ini akan mendukung semua order types, exit strategy, dan produk-produk dengan leverage. "}
                  </li>
                  <br />
                  <li>
                    <p><b>Order Book Crypto</b></p>
                    Order Book Crypto pada aplikasi akan memungkinkan kamu untuk mengakses kedalaman pasar (market depth) dan bertransaksi langsung dari order book. Order book akan tersedia hingga 5 level untuk 100 koin pilihan.
                  </li>
                </ul>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
