import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./recurring-faq.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Auto Invest?",
    answer: "Auto Invest atau juga biasa dikenal dengan systematic investment plan atau dollar-cost averaging plan, adalah salah satu cara untuk berinvestasi dalam jumlah tetap dan berulang secara teratur dengan periode yang dapat kita tentukan.",
  },
  {
    question: "Apa tujuan dari menggunakan fitur Auto Invest?",
    answer: "Tujuan dari fitur Auto Invest adalah untuk mengurangi risiko fluktuasi harga pasar suatu aset sehingga bisa mendapatkan harga pasar yang lebih bervariasi atau tidak pada satu periode waktu tertentu.",
  },
  {
    question: "Bagaimana cara membuat Auto Invest di Pluang?",
    answer: "Untuk membuat Auto Invest di Pluang, kamu harus menentukan aset apa yang ingin kamu beli, jumlah yang ingin kamu investasikan secara teratur, dan seberapa sering kamu ingin berinvestasi (misal: setiap hari, setiap bulan, atau setiap perempat tahun).",
  },
  {
    question: "Aset apa saja yang dapat dibeli menggunakan Auto Invest?",
    answer: "Auto Invest dapat digunakan untuk beberapa aset termasuk Emas, Aset Crypto, Saham AS, dan ETF.",
  },
];

export function RecurringFaq() {
  return (
    <div className={styles.faqsWrapper}>
      <div className={cn("title-4", styles.faqsTitle)}>FAQ</div>
      <FaqList items={FAQ_ITEMS} />
      <div>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/article/Pertanyaan-Umum-Tentang-Investasi-Rutin-Recurring-Buy" target="_blank">Lihat Semua Pertanyaan</PageLink>
        </div>
      </div>
    </div>
  );
}
