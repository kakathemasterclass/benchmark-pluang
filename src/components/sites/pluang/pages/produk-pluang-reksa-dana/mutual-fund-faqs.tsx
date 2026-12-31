import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./mutual-fund-faqs.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Bagaimana Pluang melindungi investasi reksa dana saya?",
    answer: "Pluang diawasi oleh Otoritas Jasa Keuangan (OJK). Unit reksa dana kamu disimpan di bank kustodian independen, yang juga mengawasi manajer investasi pengelola reksa dana tersebut.",
  },
  {
    question: "Bagaimana cara investasi reksa dana di Pluang?",
    answer: "Sebelum kamu dapat berinvestasi, kamu harus melengkapi data-data verifikasi termasuk dengan data KYC 2 yang akan diregistrasi ke KSEI. Setelah berhasil, kamu dapat berinvestasi pada produk reksa dana pilihanmu.",
  },
  {
    question: "Produk reksa dana apa saja yang tersedia di Pluang?",
    answer: "Pluang bekerja sama dengan 7 manajer investasi (UOB-AM, Batavia, Pinnacle, Bahana, BNI-AM, dan Syailendra) untuk menghadirkan total 17 produk dalam 4 kelas aset: Pasar uang, pendapatan tetap, ekuitas, dan reksa dana campuran. Beberapa produk bersifat konvensional, dan lainnya berbasis syariah.",
  },
];

export function MutualFundFaqs() {
  return (
    <div className="body-container">
      <h2 className={styles.faqsTitle}>FAQ</h2>
      <FaqList items={FAQ_ITEMS} />
      <div className={styles.faqsButtonWrapper}>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/topic/0TO5j000000LWSUGA4/reksa-dana" target="_blank">
            <button className={styles.faqsButton} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
