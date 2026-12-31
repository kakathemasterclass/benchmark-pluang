import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./faq.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Bagaimana cara saya mulai trading Komoditas di Pluang?",
    answer: <>{"Pertama, pastikan kamu sudah menyelesaikan verifikasi yang diperlukan untuk mengakses Komoditas (verifikasi yang sama dengan Saham AS). Untuk mengisi saldo USD Margin (Komoditas), transfer dana dari Saldo USD kamu atau konversi saldo langsung dari saldo IDR milikmu. "}<br /><br />{"Buka menu Eksplor atau Trade Page. Di bawah tab \"Komoditas\", kamu bisa melihat berbagai aset komoditas (Emas/XAUUSD, Perak/XAGUSD, Minyak Mentah/UKOUSD). Pilih satu aset dan buka posisi long atau short."}</>,
  },
  {
    question: "Apa keuntungan trading Komoditas di Pluang?",
    answer: "Komoditas seperti emas, perak, dan minyak bergerak secara independen dari saham dan crypto, sehingga dapat menjadi pilihan untuk mendiversifikasi portofoliomu dan berpotensi cuan terlepas dari arah pasar. Ambil posisi long untuk ambil kesempatan dari kenaikan harga, atau short untuk saat harga turun. Dengan leverage, kamu bisa mengontrol posisi yang lebih besar dengan modal yang lebih kecil. Karena aset-aset ini juga termasuk aktif diperdagangkan di dunia, kamu mendapatkan likuiditas yang dalam serta pergerakan harga setiap saat.",
  },
  {
    question: "Apa ada biaya transaksi Komoditas di Pluang?",
    answer: <>{"Semua transaksi Komoditas memiliki struktur biaya transparan yang ditampilkan langsung sebelum kamu membuat order. Biaya ini termasuk 0% biaya transaksi, biaya pihak ketiga (JFX & KBI), dan biaya swap untuk posisi terbuka (overnight). Swap bisa berupa kredit kecil atau biaya yang perlu dibayar, tergantung instrumen dan arah posisi. "}<br /><br />{"Tidak ada biaya tambahan untuk memindahkan dana antara Saldo USD dan USD Margin (Komoditas). Pelajari lebih lanjut tentang "}<PageLink href="/biaya/commodities">biaya</PageLink>{" Pluang."}</>,
  },
  {
    question: "Apakah trading Komoditas di Pluang aman?",
    answer: <>{"Ya. Trading Komoditas di Pluang disediakan oleh PT PG Berjangka, entitas yang berizin dan diawasi oleh Bappebti (Badan Pengawas Perdagangan Berjangka Komoditi), regulator perdagangan berjangka di Indonesia. Semua transaksi dikliring melalui infrastruktur bursa dan kliring berizin, dan posisi serta margin kamu dipantau secara transparan di aplikasi secara real-time. "}<br /><br />Meski begitu, Komoditas adalah produk dengan leverage. Potensi untung maupun rugi fluktuatif sesuai margin yang kamu gunakan, jadi pastikan kamu menggunakan dana yang siap kamu relakan risikonya, dan baca Informasi Risiko sebelum memulai trading. Setiap keputusan investasi merupakan tanggung jawab pribadi masing-masing pengguna, dibuat berdasarkan pertimbangan sendiri, tanpa tekanan atau rasa urgensi, dan sesuai dengan profil risiko serta kemampuan finansial, tanpa menggunakan dana melebihi kemampuan.</>,
  },
];

export function Faq() {
  return (
    <div className="body-container">
      <h2 className={styles.faqsTitle}>FAQ</h2>
      <FaqList items={FAQ_ITEMS} classNames={{ accordion: styles.faqBackgroundColor, icon: styles.arrowIcon, title: styles.title, details: styles.descriptionColor }} />
      <div className={styles.faqsButtonWrapper}>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="/faq#commodities" target="_blank">
            <button className={styles.faqsButton} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
