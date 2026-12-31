import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./leverage.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Leverage?",
    answer: "Leverage adalah fitur yang memungkinkan kamu membeli hingga 4x lebih banyak saham dengan saldo yang kamu miliki. Dengan menggunakan fitur ini kamu berpotensi memperoleh lebih banyak keuntungan dengan modal yang lebih sedikit. Saat ini, Pluang menawarkan leverage dengan rasio 2x dan 4x Day Trade. Artinya, ketika kamu top up sebanyak $100,00 ke akun leverage kamu dengan menggunakan 2x leverage, daya beli kamu dapat naik hingga $200,00. Jika kamu menggunakan 4x Day Trade, daya beli kamu dapat naik hingga $400,00, namun Leverage Day Trade mengharuskan kamu untuk menutup posisi sebelum jam bursa berakhir.",
  },
  {
    question: "Bagaimana cara menggunakan Leverage?",
    answer: <>{"Untuk menggunakan leverage di aplikasi Pluang kamu dapat mengikuti langkah-langkah berikut "}<ol>
        <li>Temukan saham dengan leverage — Masuk ke halaman eksplor dan pilih tab “Saham AS”, kamu dapat mengaktifkan filter leverage untuk melihat saham yang bisa dibeli dengan menggunakan leverage.</li>
        {" "}
        <li>Beli dengan leverage — 2x leverage ataupun 4x leverage Day Trade dapat diaplikasikan dengan memilih opsi leverage yang kamu inginkan di halaman aset.</li>
        {" "}
        <li>Transaksi dengan total saldomu — Saat kamu membuka posisi untuk Saham AS, daya beli merupakan total dari seluruh saldo yang ada di aplikasi Pluang. Kamu dapat membeli saham seharga hingga 4x dari daya beli.</li>
      </ol>{" Kamu dapat melihat langkah-langkah menggunakan leverage di aplikasi pluang pada tautan berikut: "}<PageLink href="/id/blog/academy/leverage-101/cara-menggunakan-leverage-di-aplikasi-pluang" style={{ color: "#6F6F6F", textDecoration: "underline" }}>https://pluang.com/id/blog/academy/leverage-101/cara-menggunakan-leverage-di-aplikasi-pluang</PageLink></>,
  },
  {
    question: "Apa itu Margin Call?",
    answer: "Margin call adalah situasi di mana ekuitas kamu berada di 70% margin yang dipakai, atau di bawahnya. Situasi ini akan terjadi apabila harga aset yang kamu beli telah turun ke level di mana ekuitas kamu berada di 70% atau di bawahnya. Setelah kamu terkena margin call, kamu tidak dapat membuka posisi baru, namun, kamu kamu masih dapat menjual posisimu.",
  },
  {
    question: "Apa itu biaya leverage harian?",
    answer: "Biaya leverage harian dikenakan per harian ke akun leverage kamu setelah market ditutup jika kamu menahan kepemilikan saham AS leverage setelah jam tutup bursa. Biaya ini akan dikenakan setiap harinya, termasuk di hari kerja dan akhir minggu.",
  },
];

export function LeverageSection3() {
  return (
    <div className={styles.faqsWrapper}>
      <div className={cn("title-4", styles.faqsTitle)}>FAQ</div>
      <FaqList items={FAQ_ITEMS} />
      <div>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/topic/0TO5j000000LWSVGA4/saham-as" target="_blank">Lihat Semua Pertanyaan</PageLink>
        </div>
      </div>
    </div>
  );
}
