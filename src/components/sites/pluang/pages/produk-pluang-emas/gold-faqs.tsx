import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./gold-faqs.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apakah aman membeli emas di Pluang?",
    answer: "Emas yang kamu beli di Pluang dikelola oleh PT Pluang Emas Sejahtera sebagai Pedagang Emas Fisik Digital, yang berlisensi dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti). Emasmu disimpan oleh PT ICDX Logistik Berikat (ILB) yang bekerja sama dengan PT Brinks Solutions Indonesia (Brink's), dicatat di Bursa Komoditi dan Derivatif Indonesia (ICDX), dan dijamin oleh Indonesia Clearing House (ICH). Jadi, keamanannya sudah terjamin.",
  },
  {
    question: "Apakah aplikasi Pluang berlisensi?",
    answer: "Aplikasi Pluang dikembangkan oleh PT. Bumi Santosa Cemerlang yang terdaftar sebagai Penyelenggara Sistem Elektronik (PSE) pada Kominfo. Nomor Tanda Daftar PT. Bumi Santosa Cemerlang di Kominfo: 001302.01/DJAI.PSE/10/2021.",
  },
  {
    question: "Mengapa saya harus investasi emas?",
    answer: "Investasi emas memberikan perlindungan terhadap inflasi dan depresiasi Rupiah sehingga cocok dijadikan aset aman (safe-haven). Makanya, harga emas cenderung naik saat terjadi krisis dan ketidakpastian ekonomi karena banyak diandalkan investor sebagai penyelamat.",
  },
  {
    question: "Dapatkah saya kehilangan uang investasi di emas?",
    answer: "Seperti komoditas apapun, harga emas bisa naik atau turun. Namun, dalam jangka panjang emas telah memberikan hasil yang stabil terhadap Rupiah yang cenderung mengalami depresiasi. Selama 25 tahun terakhir, emas telah memberikan imbal hasil 15% per tahun.",
  },
  {
    question: "Apakah saya dapat mengambil emas dalam bentuk logam mulia?",
    answer: "Tentu saja! Emas yang dibeli di aplikasi Pluang akan tersimpan dalam bentuk Saldo Emas. Kamu dapat menarik emas fisik dengan mengikuti petunjuk yang ada.",
  },
  {
    question: "Mengapa harga emas di Pluang tidak berubah pada akhir pekan?",
    answer: "Harga Emas Pluang mengikuti harga emas fisik ANTAM dan harga emas global berdasarkan data agregat dari berbagai mitra, dengan jam perdagangan aktif pada Senin 07:00 WIB hingga Sabtu 06:00 WIB.",
  },
  {
    question: "Apakah emas di Pluang sama dengan emas ANTAM?",
    answer: "Ya, emas Pluang diproduksi oleh ANTAM. Jika kamu melakukan beli atau jual emas di Platform Pluang, maka yang sebenarnya kamu perdagangkan adalah kepemilikan digital atas emas fisik batangan. Emas batangan tersebut diproduksi oleh ANTAM, dan disimpan di Pegadaian.",
  },
];

export function GoldFaqs() {
  return (
    <div className="body-container">
      <h2 className={styles.faqsTitle}>FAQ</h2>
      <FaqList items={FAQ_ITEMS} />
      <div className={styles.faqsButtonWrapper}>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/topic/0TO5j000000LWSPGA4/tentang-emas" target="_blank">
            <button className={styles.faqsButton} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
