import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import faqStyles from "./faq.module.css";

const LIS = [
  {
    b: "Periode Bonding:",
    li: "Saat pertama kali melakukan staking, aset crypto kamu akan memasuki periode bonding, yaitu masa penguncian awal yang dibutuhkan jaringan untuk memvalidasi dan mengamankan staking kamu. Pada tahap ini, aset belum menghasilkan reward dan tidak dapat digunakan untuk transaksi lain.",
  },
  {
    b: "Periode Earning:",
    li: "Setelah periode bonding selesai, aset kamu akan mulai menghasilkan reward secara otomatis. Kamu akan terus menerima reward selama aset tetap di-stake.",
  },
  {
    b: "Unbonding Period:",
    li: "Jika kamu memilih untuk melakukan unstake, aset akan memasuki periode unbonding, yaitu masa tunggu sebelum aset dikembalikan ke saldo spot kamu. Selama periode ini, aset dalam keadaan terkunci, tidak lagi menghasilkan reward, dan belum bisa digunakan. Proses ini bertujuan untuk menjaga keamanan dan kestabilan jaringan.",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Staking?",
    answer: "Staking adalah proses mengunci aset crypto untuk mendukung keamanan dan operasional jaringan blockchain. Sebagai imbalannya, kamu akan mendapatkan reward, mirip seperti bunga pada deposit.",
  },
  {
    question: "Bagaimana cara mulai staking di platform ini?",
    answer: "Cukup pilih aset crypto yang tersedia, tentukan jumlah yang ingin kamu stake, lalu konfirmasi transaksinya. Reward akan mulai berjalan sesuai APR dari aset tersebut.",
  },
  {
    question: "Bagaimana proses Staking berlangsung?",
    answer: <>Proses staking terdiri dari 3 tahap utama:<br /><ul>
        {LIS.map((item, index) => (
          <li key={index}>
            <b>{item.b}</b>
            <ul>
              <li>{item.li}</li>
            </ul>
          </li>
        ))}
      </ul></>,
  },
  {
    question: "Kapan saya akan menerima reward?",
    answer: "Reward dibagikan sesuai dengan frekuensi distribusi dari masing-masing aset crypto. Kamu bisa memantau reward yang kamu terima langsung dari portofoliomu.",
  },
  {
    question: "Apakah staking dikenakan biaya?",
    answer: "Tidak, staking di Pluang gratis. Namun, reward dari staking akan dikenakan Pajak Penghasilan (PPh) dan PPN sesuai ketentuan yang berlaku.",
  },
];

export function Faq() {
  return (
    <div className="body-container">
      <div className={faqStyles.faqsTitle}>FAQ</div>
      <FaqList items={FAQ_ITEMS} classNames={{ accordion: faqStyles.faqBackgroundColor, icon: faqStyles.arrowIcon, title: faqStyles.title, details: faqStyles.descriptionColor }} />
      <div className={faqStyles.faqsButtonWrapper}>
        <div className={faqStyles.faqsLinkContainer}>
          <PageLink className={faqStyles.faqsLink} href="/faq/Crypto/Crypto%20Staking" target="_blank">
            <button className={cn(customButtonStyles.button, faqStyles.faqsButton)} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
