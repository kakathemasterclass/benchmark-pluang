import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./pluang-trading.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Pluang Web Trading?",
    answer: "Pluang Web Trading adalah fitur terbaru dari Pluang yang memungkinkan pengguna Pluang untuk melakukan analisis performa aset, membuat transaksi dan memonitor order mereka di website Pluang. Setiap aset telah dilengkapi dengan tampilan grafik dan indikator yang dapat dipilih untuk menunjang analisis dan pemantauan akan performa aset tersebut. Pluang Web Trading mengintegrasikan teknologi canggih dari TradingView untuk meningkatkan pengalaman tradingmu.",
  },
  {
    question: "Apakah ada biaya tambahan untuk menggunakan Pluang Web Trading?",
    answer: "Tidak ada biaya tambahan lain (di luar dari biaya transaksi Saham AS, kurs tukar mata uang, biaya top up, dan biaya cashout) yang dikenakan untuk menggunakan Pluang Web Trading.",
  },
  {
    question: "Bagaimana cara mengakses Pluang Web Trading?",
    answer: <>Semua pengguna yang sudah terdaftar dan terverifikasi di Pluang dapat mengakses Pluang Web Trading. Kamu dapat mengunjungi web<PageLink href="/">{" https://pluang.com/"}</PageLink>{", kemudian klik tombol “Log In” di sudut kanan atas. Gunakan nomor handphone yang terdaftar di akun Pluangmu untuk login. Setelah memasukkan OTP, kamu akan masuk ke tampilan Pluang Web Trading. "}<br />{" "}<br />Apabila kamu belum terdaftar, kamu juga dapat membuat akun dari website Pluang tersebut. Silakan klik tombol “Daftar” untuk mendaftarkan akun kamu.</>,
  },
  {
    question: "Apakah saya bisa melengkapi proses Verifikasi di website Pluang?",
    answer: "Mohon maaf, namun untuk proses Verifikasi Dasar dan Verifikasi Lanjutan saat ini hanya dapat dilakukan melalui aplikasi Pluang. Sehingga silakan untuk melanjutkan proses verifikasi kamu di aplikasi ya Sobat Cuan! Karena hanya pengguna yang sudah terverifikasi dasar yang dapat bertransaksi dan menggunakan semua fitur-fitur yang tersedia untuk Aset Crypto. Sementara, untuk bertransaksi di Saham AS, kamu harus sudah menyelesaikan proses Verifikasi Tambahan Saham AS.",
  },
];

export function PluangTrading3() {
  return (
    <div className={styles.faqContainer}>
      <div className={cn("title-4", styles.faqTitle)}>FAQ</div>
      <div className={styles.faqWrapper}>
        <FaqList items={FAQ_ITEMS} />
        <div className={styles.faqButtonWrapper}>
          <PageLink className={styles.faqLink} href="https://faq.pluang.com/s/article/Pertanyaan-Umum-Seputar-Fitur-Transfer-Kripto">Lihat semua pertanyaan</PageLink>
        </div>
      </div>
    </div>
  );
}
