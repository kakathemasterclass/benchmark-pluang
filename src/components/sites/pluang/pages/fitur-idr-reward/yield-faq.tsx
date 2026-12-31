import { cn } from "@/lib/utils";
import idrYieldPageStyles from "./idr-yield-page.module.css";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import yieldFaqStyles from "../../shared/styles/yield-faq.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Reward IDR?",
    answer: "Fitur yang memberi kamu reward dari saldo IDR Savings yang belum diinvestasikan. Reward dihitung harian dan masuk ke saldo tiap tanggal 10 bulan berikutnya.",
  },
  {
    question: "Apakah ada jumlah saldo minimum untuk mendapatkan reward?",
    answer: "Tidak ada jumlah saldo IDR Savings minimum untuk mulai menerima reward. ",
  },
  {
    question: "Saldo mana yang akan diperhitungkan untuk Reward IDR?",
    answer: "Saldo yang akan diperhitungkan untuk reward adalah saldo IDR Savings pada pukul 23:59 WIB setiap hari sepanjang bulan. Saldo IDR Savings ini tidak termasuk saldo yang sedang dipakai untuk transaksi diproses.",
  },
  {
    question: "Apakah ada biaya?",
    answer: "Tidak ada biaya yang dikenakan untuk mendapatkan Reward IDR, namun reward akan dikenakan PPh Pasal 17 sebesar 15%.",
  },
  {
    question: "Apakah saya bisa mengaktifkan Reward IDR pada tengah bulan?",
    answer: "Kamu bisa mengaktifkan fitur ini pada tanggal berapa pun, tetapi reward yang akan kamu terima akan diprorata berdasarkan jumlah hari di mana fitur Reward IDR telah aktif.",
  },
];

export function YieldFaq() {
  return (
    <div className={cn("body-container", yieldFaqStyles.container, idrYieldPageStyles.faq)}>
      <h2 className={yieldFaqStyles.title}>FAQ</h2>
      <div className={yieldFaqStyles.list}>
        <FaqList items={FAQ_ITEMS} classNames={{ accordion: yieldFaqStyles.faqBackground, icon: yieldFaqStyles.arrowIcon, title: yieldFaqStyles.faqTitle, details: yieldFaqStyles.faqDescription }} />
      </div>
    </div>
  );
}
