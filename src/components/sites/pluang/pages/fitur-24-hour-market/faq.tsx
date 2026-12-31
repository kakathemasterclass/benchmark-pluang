import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import faqStyles from "./faq.module.css";

const THS = [
  {
    spans: [
      { span: null },
    ],
  },
  {
    spans: [
      { span: "Overnight Hours (07:00-16:00 WIB)" },
    ],
  },
  {
    spans: [
      { span: "Pre-Market (16:00-21:30 WIB)" },
    ],
  },
  {
    spans: [
      { span: "Jam Reguler (21:30-04:00 WIB)" },
    ],
  },
  {
    spans: [
      { span: "After Hours" },
      { span: "(04:00-07:00 WIB)" },
    ],
  },
];

const TRS = [
  {
    tds: [
      { td: "Sebelum" },
      { td: "-" },
      { td: "Limit Order" },
      { td: "Limit Order, Market Order" },
      { td: "Limit Order" },
    ],
  },
  {
    tds: [
      { td: "Sesudah" },
      { td: "Limit Order" },
      { td: "Limit Order" },
      { td: "Limit Order, Market Order" },
      { td: "Limit Order" },
    ],
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu 24-Hour Market?",
    answer: "24-Hour Market adalah sebuah fitur yang memungkinkan kamu untuk membeli dan menjual Saham AS & ETF selama 24 jam—termasuk di luar jam pasar modal reguler—mulai dari Senin 07:00 WIB hingga Sabtu 07:00 WIB. Fitur ini didukung oleh sistem trading after-hours dari mitra kami, Alpaca Securities LLC.",
  },
  {
    question: "Bagaimana jam operasional untuk 24-Hour Market?",
    answer: "Fitur ini tersedia selama 24 jam mulai Senin pukul 07:00 WIB hingga Sabtu pukul 07:00 WIB, kecuali akhir pekan dan saat pasar modal libur.",
  },
  {
    question: "Tipe order apa yang tersedia untuk 24-Hour Market?",
    answer: <>Lihat tabel di bawah ini untuk mempelajari lebih lanjut mengenai perbedaan tipe order sebelum dan sesudah adanya 24-Hour Market.<br /><div className="table-faqs">
        <table>
          <tbody>
            <tr>
              {THS.map((item, index) => (
                <th key={index}>
                  {item.spans.map((item, index) => (
                    <span key={index}>{item.span}</span>
                  ))}
                </th>
              ))}
            </tr>
            {TRS.map((item, index) => (
              <tr key={index}>
                {item.tds.map((item, index) => (
                  <td key={index}>{item.td}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div></>,
  },
  {
    question: "Apakah ada biaya tambahan untuk 24-Hour Market?",
    answer: <>{"Tidak ada biaya tambahan yang dikenakan. Semua biaya yang ada di 24-Hour Market adalah biaya yang dikenakan saat jam pasar modal reguler. Pelajari lebih lanjut tentang "}<PageLink href="/biaya/us-stocks">biaya Pluang</PageLink></>,
  },
  {
    question: "Apa risiko trading di luar jam reguler?",
    answer: "24-Hour Market dapat menawarkan kesempatan trading yang lebih banyak. Namun, perlu diperhatikan bahwa ada kemungkinan fluktuasi harga yang tinggi dan likuiditas lebih rendah. Pastikan kamu trading dengan bijak.",
  },
];

export function Faq() {
  return (
    <div className={cn("section-container", faqStyles.container)}>
      <div className={cn("title-4", faqStyles.titleFaq)}>FAQ</div>
      <div className={cn("section-container", faqStyles.faqConatiner)}>
        <FaqList items={FAQ_ITEMS} classNames={{ accordion: faqStyles.faqBackgroundColor, icon: faqStyles.arrowIcon, title: faqStyles.title, details: faqStyles.descriptionColor }} />
        <div className={faqStyles.faqLink}>
          <PageLink href="https://faq.pluang.com/s/article/Pertanyaan-Umum-Seputar-24-Hour-Market">
            <button className={customButtonStyles.button} type="button">Lihat semua pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
