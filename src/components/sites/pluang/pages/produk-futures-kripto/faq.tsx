import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import faqStyles from "./faq.module.css";

const LIS = [
  { li: "Tentu saja! Crypto Futures di Pluang mematuhi regulasi di Indonesia, jadi kamu tidak perlu khawatir." },
  {
    li: <>{"Crypto Futures (Derivatif Aset Keuangan Digital) oleh PT Bumi Santosa Cemerlang berlisensi dan diawasi oleh Otoritas Jasa Keuangan (OJK). Semua transaksi difasilitasi oleh Central Finansial X (CFX) dan diverifikasi oleh Kliring Komoditi Indonesia (KKI). "}<PageLink href="/keamanan">Pelajari lebih lanjut</PageLink></>,
  },
  {
    li: "Crypto Futures sudah diminati secara global sejak 2017 dengan total volume transaksi mencapai lebih dari $60 triliun di seluruh dunia.",
  },
];

const DIVS = [
  { label: "0,05%", label2: "0,0174%", span: "Total Biaya Maker", label3: "0,1755%" },
  { label: "0,15%", label2: "0,0284%", span: "Total Biaya Taker", label3: "0,2865%" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Crypto Futures?",
    answer: "Crypto Futures adalah kontrak finansial yang memungkinkan trader untuk berspekulasi pada harga crypto tanpa harus memiliki aset acuannya. Kini, Pluang menawarkan kontrak futures perpetual yang tidak memiliki tanggal kedaluwarsa, sehingga kamu bisa mempertahankan posisi tanpa batas waktu selama margin mencukupi. Kontrak ini juga menawarkan leverage yang memungkinkan kamu untuk mengontrol posisi lebih besar dengan modal yang lebih sedikit. Pluang juga menyediakan USDT dengan spread yang kompetitif untuk membantu kamu memulai trading Crypto Futures.",
  },
  {
    question: "Apa yang membedakan Crypto Futures dari trading spot crypto?",
    answer: "Tidak seperti trading spot, Crypto Futures memungkinkan kamu untuk trading dari pergerakan harga tanpa harus memiliki asetnya, menggunakan kontrak finansial tanpa tanggal kedaluwarsa. Kamu bisa membuka posisi long dan short untuk memanfaatkan tren market naik (bullish) dan turun (bearish). Crypto Futures juga menawarkan leverage, sehingga kamu bisa mengontrol posisi lebih besar dengan modal yang lebih kecil. Namun, hal ini disertai dengan risiko dan kesulitan yang lebih tinggi karena penggunaan leverage.",
  },
  {
    question: "Apakah Crypto Futures Trading di Pluang aman?",
    answer: (
      <ul>
        {LIS.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ul>
    ),
  },
  {
    question: "Apakah ada biaya untuk Crypto Futures?",
    answer: <>Ya, struktur biaya akan mengikuti sistem biaya maker-taker dengan skema sebagai berikut:<br /><div className="listBox_main">
        {DIVS.map((item, index) => (
          <div key={index} className="listBox">
            <ul className="dFlex">
              <li>
                <span>Biaya Transaksi Pluang</span>
                <label>0,1081%</label>
              </li>
              <li>
                <span>Biaya CFX</span>
                <label>{item.label}</label>
              </li>
              <li>
                <span>PPN*</span>
                <label>{item.label2}</label>
              </li>
              <li className="mainTitleList">
                <span>{item.span}</span>
                <label>{item.label3}</label>
              </li>
            </ul>
          </div>
        ))}
      </div><p>*Perhitungan PPN ini adalah 11% dari Biaya Transaksi Pluang dan Biaya CFX.</p>{"Pelajari lebih lanjut tentang biaya maker-taker "}<PageLink href="/akademi/kamus/maker-taker">di sini</PageLink>.</>,
  },
];

export function Faq() {
  return (
    <div className="body-container">
      <div className={faqStyles.faqsTitle}>FAQ</div>
      <FaqList items={FAQ_ITEMS} classNames={{ accordion: faqStyles.faqBackgroundColor, icon: faqStyles.arrowIcon, title: faqStyles.title, details: faqStyles.descriptionColor }} />
      <div className={faqStyles.faqsButtonWrapper}>
        <div className={faqStyles.faqsLinkContainer}>
          <PageLink className={faqStyles.faqsLink} href="https://faq.pluang.com/s/article/Pertanyaan-Umum-Mengenai-Futures-Kripto" target="_blank">
            <button className={cn(customButtonStyles.button, faqStyles.faqsButton)} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
