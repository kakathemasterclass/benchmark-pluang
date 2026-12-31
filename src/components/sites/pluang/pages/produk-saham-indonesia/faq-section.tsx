import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./faq-section.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Bagaimana cara saya memulai trading Saham Indonesia di Pluang?",
    answer: "Pertama, kamu perlu aktivasi RDN kamu dan top up Saldo RDN. Setelah itu, kamu bisa melihat daftar Saham Indonesia di halaman Eksplor. Pilih saham yang kamu inginkan dan mulai trading Saham Indonesia!",
  },
  {
    question: "Apa keuntungan trading Saham Indonesia di Pluang?",
    answer: "Pluang menawarkan platform aman, berizin, dan mudah digunakan untuk pengalaman trading yang lebih praktis, dan kemudahan mengelola portofolio Saham Indonesia kamu dengan Crypto, Saham AS, Emas, dan aset lainnya. Semua dalam satu aplikasi.",
  },
  {
    question: "Berapa biaya transaksi Saham Indonesia di Pluang?",
    answer: <>{"Transaksi pembelian Saham ID dikenakan biaya sebesar 0,15% dan 0,25% untuk penjualan. Biaya ini sudah mencakup pajak dan biaya pihak ketiga. Pelajari lebih lanjut tentang "}<PageLink href="/biaya/id-stocks" target="blank">biaya Pluang</PageLink></>,
  },
  {
    question: "Apakah trading Saham Indonesia di Pluang aman?",
    answer: "Ya, Saham Indonesia (oleh PT Sarana Santosa Sejati sebagai Mitra Pemasaran Perantara Pedagang Efek Level II yang bekerja sama dengan PT Pluang Maju Sekuritas sebagai Perusahaan Efek) berizin dan diawasi oleh OJK.",
  },
  {
    question: "Apakah saya akan mendapatkan dividen dari saham saya?",
    answer: <>{"Ya, kamu bisa mendapatkan dividen dari saham jika kamu memiliki saham sebelum tanggal cumulative date saham tersebut. Pelajari lebih lanjut tentang "}<PageLink href="/blog/glossary/dividen-adalah" target="blank">dividen</PageLink></>,
  },
];

export function FaqSection() {
  return (
    <div className="body-container">
      <div className={styles.faqSection}>
        <h2 className={styles.heading}>FAQ</h2>
        <FaqList items={FAQ_ITEMS} />
        <div className={styles.faqBtn}>
          <PageLink className={styles.moreButton} href="https://faq.pluang.com/s/article/Pertanyaan-Umum-Tentang-Saham-Indonesia">Lihat Semua Pertanyaan</PageLink>
        </div>
      </div>
    </div>
  );
}
