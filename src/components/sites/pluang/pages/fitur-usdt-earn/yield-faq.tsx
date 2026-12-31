import { cn } from "@/lib/utils";
import usdtYieldPageStyles from "./usdt-yield-page.module.css";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import yieldFaqStyles from "../../shared/styles/yield-faq.module.css";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu USDT Earn?",
    answer: "USDT Earn memungkinkan kamu mendapatkan reward harian dari USDT yang kamu setor, dengan distribusi reward setiap bulan. Kamu bisa setor atau tarik kapan saja, dengan proses 3 hari untuk masing-masing transaksi.",
  },
  {
    question: "Kapan USDT saya mulai mendapatkan reward?",
    answer: "USDT kamu mulai mendapatkan reward setelah periode penyetoran selesai. Setelah itu, reward dihitung setiap hari pukul 08:00 WIB.",
  },
  {
    question: "Kapan reward saya dibayarkan?",
    answer: "Reward dibayarkan setiap tanggal 5 ke saldo USDT kamu.",
  },
  {
    question: "Apakah ada biaya atau batasan?",
    answer: "Tidak ada biaya maupun batas maksimum penyetoran. Kamu bisa mulai dari 1 USDT.",
  },
  {
    question: "Apakah nilai APR selalu sama?",
    answer: "Tidak. APR dapat berubah mengikuti kondisi pasar. Saat ini, member Pluang+ mendapatkan 2,18% APR, sedangkan pengguna Pluang Reguler mendapatkan 1,08% APR.",
  },
];

export function YieldFaq() {
  return (
    <div className={cn("body-container", yieldFaqStyles.container, usdtYieldPageStyles.faq)}>
      <h2 className={yieldFaqStyles.title}>FAQ</h2>
      <div className={yieldFaqStyles.list}>
        <FaqList items={FAQ_ITEMS} classNames={{ accordion: yieldFaqStyles.faqBackground, icon: yieldFaqStyles.arrowIcon, title: yieldFaqStyles.faqTitle, details: yieldFaqStyles.faqDescription }} />
      </div>
    </div>
  );
}
