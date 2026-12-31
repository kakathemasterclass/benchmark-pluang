import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./pocket.module.css";

const LIS = [
  { li: "Sederhana dan serbaguna: Pemilihan saham di Pocket didasari oleh ide dan strategi yang saling berhubungan dan mudah dimengerti." },
  {
    li: "Beragam: Berinvestasi pada beragam saham melindungi kamu dari volatilitas yang terjadi hanya satu saham tertentu, sehingga Pocket memiliki risiko yang lebih rendah.",
  },
  { li: "Tanpa lock-ins dan kendali penuh: Kamu memiliki kendali dan kepemilikan penuh terhadap Pocket kamu, tanpa lock-ins." },
];

const LIS_2 = [
  { li: "Bertransaksi berbagai saham dalam 1 klik — Buat order untuk hingga 5 saham berbeda dalam 1 klik dan hemat waktumu." },
  {
    li: "Pemantauan dan pengelolaan yang mudah — Pantau kinerja investasi kamu dengan informasi sederhana Total Returns yang juga menghitung aksi korporasi dan dividen.",
  },
  {
    li: "Tidak ada periode lock-in — Jual Pocket-mu kapan saja. Mirip dengan saham, Pocket ditransaksikan real-time. Tidak perlu menunggu lagi untuk mendapatkan uangmu kembali.",
  },
];

const LIS_3 = [
  {
    li: "Apabila kamu pemula dalam berinvestasi, mulai dengan membangun portofolio sehat dengan berinvestasi di daftar saham yang telah disediakan di Pocket berdasarkan tema atau strategi yang sejenis.",
  },
  {
    li: "Apabila kamu sudah familiar dengan ekuitas, eksplorasi sekumpulan Pocket berdasarkan tema yang sejenis, seperti dari Value, Growth, atau Dividen.",
  },
  { li: "Apabila kamu ingin memilih sahammu sendiri, buatlah dan berinvestasi di Pocket buatanmu sendiri." },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Pockets?",
    answer: "Pockets adalah fitur investasi modern yang dapat membantu kamu untuk membangun portofolio yang beragam, dengan biaya rendah dan dalam jangka waktu panjang. Setiap Pocket adalah keranjang berisi saham-saham yang memiliki strategi, ide, atau tema yang sejenis.",
  },
  {
    question: "Mengapa saya harus berinvestasi di Pockets?",
    answer: <>{"Pockets adalah cara termudah untuk membeli dan mengelola beberapa portofolio saham. "}<ul style={{ paddingLeft: 30, margin: 0 }}>
        {LIS.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ul></>,
  },
  {
    question: "Mengapa Pluang Pocket berbeda dengan fitur lain?",
    answer: <>{"Mudah digunakan "}<ul style={{ paddingLeft: 30, margin: 0 }}>
        {LIS_2.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ul><br />{" Mudah dimengerti "}<ul style={{ paddingLeft: 30, margin: 0 }}>
        <li>Ide yang saling berhubungan dan unik — Kamu tidak perlu menjadi seorang ahli untuk berinvestasi di Pocket. Setiap Pocket dibuat berdasarkan pada tema, strategi, atau objektif sederhana.</li>
        <li>Transparan — Berinvestasi di aset yang kamu yakini dan lihat ke mana uangmu diinvestasikan. Tanpa biaya maupun pergerakan dana tersembunyi.</li>
      </ul><br />{" Kendali penuh "}<ul style={{ paddingLeft: 30, margin: 0 }}>
        <li>Kepemilikan — Nikmati kepemilikan penuh dari saham yang kamu beli di Pocket-mu, sama seperti memiliki saham satuan.</li>
        <li>Dividen dan aksi korporasi lainnya — Dapatkan dividen langsung ke akunmu. Sebagai pemegang saham, kamu akan menikmati semua keuntungan dari aksi korporasi perusahaan.</li>
      </ul></>,
  },
  {
    question: "Bagaimana cara Pockets bekerja?",
    answer: <>{"Pockets terdiri dari 3 bagian, yaitu: "}<ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
        <li>
          {"  1. Berinvestasi "}
          <br />
          {" Berinvestasi di Pluang Pocket menggunakan dana dari akunmu. Kamu dapat memulai investasi rutin atau membeli di awal sekaligus."}
        </li>
        <br />
        <li>
          {"  2. Pemantauan "}
          <br />
          {" Kamu dapat memantau kinerja investasi dan dividen Pocket-mu dan mengevaluasi portofolio-mu di “Investments”. Di sini, kamu dapat melihat detil dari setiap saham yang kamu investasikan, sehingga kamu bisa mengetahui di mana dana-mu setiap saat."}
        </li>
        <br />
        <li>
          {"  3. Pengelolaan "}
          <br />
          {" Kamu memiliki kontrol penuh atas investasimu. Kamu bisa menjual salah satu saham, mengedit investasi rutin, dan lain-lain."}
        </li>
      </ul></>,
  },
  {
    question: "Bagaimana saya memilih Pocket mana untuk memulai berinvestasi?",
    answer: <>{"Cara terbaik untuk memulai adalah dengan metode berikut: "}<ul style={{ paddingLeft: 30, margin: 0 }}>
        {LIS_3.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ul></>,
  },
];

export function PocketSection4() {
  return (
    <div className={styles.faqsWrapper}>
      <div className={cn("title-4", styles.faqsTitle)}>FAQ</div>
      <FaqList items={FAQ_ITEMS} />
      <div>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/article/Pertanyaan-Umum-Tentang-Pluang-Pocket" target="_blank">Lihat Semua Pertanyaan</PageLink>
        </div>
      </div>
    </div>
  );
}
