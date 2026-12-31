import { cn } from "@/lib/utils";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./faq.module.css";

const LIS = [
  { li: "Analisis Teknikal: Pola chart, indikator teknikal, dan outlook bullish atau bearish." },
  { li: "Analisis Fundamental: Metrik utama yang memengaruhi nilai aset." },
  { li: "Analisis Sentimen: Trend kabar, opini pasar, dan sentimen publik." },
  { li: "Risiko dan Katalis: Peristiwa atau isu yang bisa memengaruhi harga aset." },
];

const LIS_2 = [
  { li: "Analisis berdasarkan AI mungkin memiliki eror, keterlambatan, atau data yang kurang lengkap." },
  { li: "Hasil dari analisis berdasarkan AI merupakan kemungkinan, bukan fakta yang pasti." },
  { li: "Aura AI bertujuan untuk membantu risetmu, bukan menjadi satu-satunya sumber yang mendasari keputusan investasimu." },
  {
    li: <>Pembaruan Data<br />Harap diperhatikan bahwa data mungkin tidak selalu diperbarui setiap kamu mengetuk tombol AI.<br />a. Saham AS: Diperbarui setiap 3 jam sekali saat pasar buka, dan setiap 6 jam sekali saat pasar tutup.<br />b. Crypto: Diperbarui setiap 6 jam.</>,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Aura AI?",
    answer: "Aura AI adalah fitur analisis pasar berbasis AI pertama di Indonesia yang dapat membantumu memahami insight pasar secara cepat. Aura AI merangkum data teknikal, fundamental, sentimen pasar, dan risiko dalam satu layar yang mudah dipahami.",
  },
  {
    question: "Data apa saja yang ditampilkan di Aura AI?",
    answer: <>Aura AI menyediakan berbagai perspektif analisis, seperti:<br /><ul>
        {LIS.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ul></>,
  },
  {
    question: "Apakah Aura AI tersedia untuk semua aset di Pluang?",
    answer: "Saat ini, Aura AI tersedia untuk aset Saham AS dan Crypto. Fitur ini akan tersedia untuk pilihan aset yang lebih banyak nantinya.",
  },
  {
    question: "Apa saja keterbatasan Aura AI?",
    answer: (
      <ol>
        {LIS_2.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ol>
    ),
  },
  {
    question: "Apakah Aura AI menyediakan rekomendasi beli atau jual?",
    answer: "Tidak. Aura AI tidak memberikan rekomendasi investasi. Analisis yang ditampilkan hanya untuk tujuan informasi, dihasilkan dari data internal dan/atau sumber pihak ketiga.",
  },
  {
    question: "Apa yang harus saya lakukan dengan analisis dari Aura AI?",
    answer: "Gunakan Aura AI sebagai referensi tambahan untuk memahami suatu aset. Lakukan riset sendiri dan kombinasikan dengan strategi pribadimu. Jika perlu, konsultasikan dengan penasihat keuangan berlisensi sebelum mengambil keputusan investasi.",
  },
];

export function Faq() {
  return (
    <div className={cn("section-container", styles.container)}>
      <div className={styles.titleFaq}>
        <div className={cn("title-4", styles.faqTitle)}>FAQ</div>
      </div>
      <div className={cn("section-container", styles.faqConatiner)}>
        <FaqList items={FAQ_ITEMS} classNames={{ accordion: styles.faqBackgroundColor, icon: styles.arrowIcon, title: styles.title, details: styles.descriptionColor }} />
      </div>
    </div>
  );
}
