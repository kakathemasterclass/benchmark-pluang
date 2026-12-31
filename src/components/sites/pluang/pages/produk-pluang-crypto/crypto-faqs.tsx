import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./crypto-faqs.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Aset Kripto?",
    answer: "Aset kripto adalah jenis aset digital baru. Crypto terdesentralisasi, tidak dikendalikan oleh otoritas pusat seperti bank atau pemerintah dan sebaliknya dipertukarkan dari orang ke orang.",
  },
  {
    question: "Seberapa amankah Aset Kripto Pluang?",
    answer: "Pluang telah bermitra dengan PT Bumi Santosa Cemerlang (BSC) untuk memberikan Anda keamanan dompet digital terbaik.",
  },
  {
    question: "Apakah Aset Kripto Pluang terregulasi?",
    answer: "Aset Kripto Pluang didukung oleh BSC (PT Bumi Santosa Cemerlang). BSC telah terdaftar di Badan Pengatur Perdagangan Berjangka Komoditi (BAPPEBTI) Indonesia.",
  },
  {
    question: "Apakah saya bisa mentransfer Aset Kripto saya ke alamat dompet kripto lain?",
    answer: "Ya, kamu bisa mengirim dan menerima Aset Kripto menggunakan dompet kripto Pluang kamu. Transaksi pengiriman dan penerimaan kripto kamu aman dan terjamin di Pluang. Kami telah bekerja sama dengan Fireblocks, salah satu penyedia penyimpanan aset digital terbesar dan teraman di dunia, untuk memfasilitasi penyimpanan Aset Kripto kamu dan transfer aset digital.",
  },
  {
    question: "What is bid-ask spread?",
    answer: "Spread adalah perbedaan harga jual dan beli dalam bentuk persentase. Berbeda dari jenis aset lainnya, spred pada aset kripto dapat naik atau turun mengikuti keadaan pasar. Hal ini dapat terjadi karena volatilitas dan likuiditas pasar. Spread dapat naik di atas 1% pada keadaan pasar yang volatil, tetapi biasanya berada di bawah 1% pada keadaan normal. Pluang akan selalu berusaha yang terbaik untuk menjaga spread serendah mungkin.",
  },
];

export function CryptoFaqs() {
  return (
    <div className="body-container">
      <h2 className={styles.cryptoFaqsTitle}>FAQ</h2>
      <div className={styles.cryptoFaqsContentWrapper}>
        <FaqList items={FAQ_ITEMS} />
        <div className={styles.cryptoFaqsButtonWrapper}>
          <div className={styles.cryptoFaqsLinkContainer}>
            <PageLink className={styles.cryptoFaqsLink} href="https://faq.pluang.com/s/topic/0TO5j000000LWSTGA4/aset-kripto" target="_blank">
              <button className={styles.cryptoFaqsButton} type="button">Lihat Semua Pertanyaan</button>
            </PageLink>
          </div>
        </div>
      </div>
    </div>
  );
}
