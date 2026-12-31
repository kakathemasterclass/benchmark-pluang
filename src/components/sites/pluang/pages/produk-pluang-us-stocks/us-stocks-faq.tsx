import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import usStocksFaqStyles from "./us-stocks-faq.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apakah investasi Saham AS di Pluang aman?",
    answer: "Tentu saja! Saham AS, ETF, dan Options difasilitasi oleh PT PG Berjangka melalui perannya sebagai Perantara Pedagang Derivatif Keuangan yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK) untuk produk derivatif keuangan dengan aset dasar berupa Efek. Transaksi dicatat pada Jakarta Futures Exchange (JFX) dan Kliring Berjangka Indonesia (KBI). Selain itu, PT PG Berjangka juga merupakan Pialang Berjangka yang berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti).",
  },
  {
    question: "Kapan saja transaksi Saham AS bisa dilakukan?",
    answer: "Dengan fitur 24-Hour Market, trading Saham AS tersedia selama 24 jam mulai Senin pukul 07:00 WIB hingga Sabtu pukul 07:00 WIB, kecuali akhir pekan dan saat pasar modal libur.",
  },
  {
    question: "Apakah saya akan mendapatkan dividen dari Saham AS yang saya investasikan?",
    answer: "Ya - jika kamu mendapatkan dividen lebih dari $0.01 (tanggal dan waktu terakhir bagi investor untuk membeli saham tertentu dan memenuhi syarat untuk menerima dividen), kamu berhak untuk menerima pembayaran dividen jika dan ketika perusahaan membayarnya.",
  },
  {
    question: "Apakah saya memiliki saham dari perusahaan yang saya investasikan?",
    answer: "Pluang menyediakan akses ke Saham AS melalui PT PG Berjangka dalam perannya sebagai Perantara Pedagang Derivatif Keuangan yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK) untuk produk derivatif keuangan dengan aset dasar berupa Efek. Seluruh transaksi dicatat pada Jakarta Futures Exchange (JFX) dan Kliring Berjangka Indonesia (KBI), serta tersalur langsung ke bursa internasional NASDAQ dan NYSE.",
  },
  {
    question: "Apa arti dari transaksi menggunakan leverage?",
    answer: "Transaksi menggunakan leverage berarti kamu hanya perlu mengeluarkan sebagian dari uang kamu untuk melakukan pembelian suatu saham. Misalnya saham AAPL diperdagangkan seharga $100/saham, jika kamu membeli 1 saham AAPL menggunakan leverage 2x maka kamu hanya perlu mengeluarkan $50 untuk membeli 1 saham AAPL.",
  },
  {
    question: "Apakah ada biaya tambahan dari transaksi menggunakan leverage?",
    answer: "Kamu bisa menikmati biaya trading Leverage Harian 0% hingga $30 selama 30 hari sejak transaksi Leverage pertama kamu! Setelah itu, biaya harian leverage berlaku mulai dari serendah 0,0125% per hari.",
  },
];

export function UsStocksFaq() {
  return (
    <div className="body-container">
      <h2 className={usStocksFaqStyles.faqsTitle}>FAQ</h2>
      <FaqList items={FAQ_ITEMS} />
      <div className={usStocksFaqStyles.faqsButtonWrapper}>
        <div className={usStocksFaqStyles.faqsLinkContainer}>
          <PageLink className={usStocksFaqStyles.faqsLink} href="https://faq.pluang.com/s/topic/0TO5j000000LWSVGA4/saham-as" target="_blank">
            <button className={cn(customButtonStyles.button, usStocksFaqStyles.faqsButton)} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
