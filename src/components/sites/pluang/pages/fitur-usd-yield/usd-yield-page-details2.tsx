import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./usd-yeild-page-details.module.css";

const THS = [
  { th: "Waktu" },
  { th: "Pluang+" },
  { th: "Regular" },
];

const TRS = [
  {
    tds: [
      { td: "September 2024" },
      { td: "4,88% menjadi 4,38%" },
      { td: "1,88% menjadi 1,38%" },
    ],
  },
  {
    tds: [
      { td: "Desember 2024" },
      { td: "4,38% menjadi 4,13%" },
      { td: "1,38% menjadi 1,13%" },
    ],
  },
  {
    tds: [
      { td: "September 2025" },
      { td: "4,13% menjadi 3,88%" },
      { td: "1,13% menjadi 0,88%" },
    ],
  },
  {
    tds: [
      { td: "November 2025" },
      { td: "3,88% menjadi 3,63%" },
      { td: "0,88% menjadi 0,63%" },
    ],
  },
  {
    tds: [
      { td: "Desember 2025" },
      { td: "3,63% menjadi 3,38%" },
      { td: "Tetap 0,63%" },
    ],
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu USD Yield?",
    answer: <>USD Yield adalah fitur dari Pluang dimana kamu akan mendapatkan Yield dari saldo USD yang tersimpan pada aplikasi Pluang. Pengguna Pluang yang mengikuti fitur ini akan mendapatkan imbal hasil per tahun dengan rincian :<ul style={{ padding: 16, margin: "0" }}>
        <li>Member Pluang Plus akan mendapatkan 3,38 per tahun</li>
        <li>Pengguna Pluang reguler akan mendapatkan 0,63% per tahun</li>
      </ul></>,
  },
  {
    question: "Apakah USD Yield ini aman?",
    answer: <>Pluang bekerja sama dengan Alpaca Securities LLC, Pialang Amerika yang beroperasi sesuai dengan regulasi United States Securities and Exchange Commissions (SEC) dan Financial Industry Regulatory Authority (FINRA).<br /><br />Saldo USD kamu akan disimpan di Bank Kustodian Amerika Serikat yang terpercaya dengan health rating AA- dari Fitch Ratings. Sehingga aset USD kamu dijamin keamanannya dengan baik di kustodian resmi yang dipercaya.</>,
  },
  {
    question: "Apakah terdapat minimum atau maksimum Saldo USD atau yield yang dapat diterima?",
    answer: "Tidak terdapat minimum saldo USD untuk memperoleh yield, tetapi harap diperhatikan bahwa kamu akan menerima yield dengan jumlah minimal $0,01. Jika yield yang seharusnya kamu terima adalah $0,00987 maka kamu tidak akan memperoleh yield.",
  },
  {
    question: "Saldo manakah yang akan mendapatkan yield?",
    answer: <>{"Kamu hanya dapat memperoleh yield pada saldo Saldo USD yang dapat ditarik, yaitu saldo selain jumlah yang ditahan untuk transaksi dalam proses. Saldo USD Margin tidak akan memperoleh yield, sedangkan saldo IDR Savings kamu bisa memperoleh Reward IDR. "}<PageLink href="/fitur/idr-reward">Pelajari lebih lanjut</PageLink></>,
  },
  {
    question: "Apakah ada biaya atau pajak?",
    answer: "Tidak ada biaya dan pajak yang dikenakan untuk mendapatkan Yield Saldo USD.",
  },
  {
    question: "Apakah tingkat Yield USD di Pluang dapat berubah?",
    answer: <>Ya. Tingkat Yield USD dan biaya Leverage di Pluang bersifat dinamis dan akan disesuaikan secara berkala mengikuti kebijakan suku bunga bank sentral AS (The Fed). Pluang berkomitmen pada transparansi dan akan selalu memberikan informasi resmi kepada pengguna setiap kali terjadi perubahan. Berikut adalah sejarah pergantian tingkat Yield USD di Pluang:<br /><table>
        <tbody>
          <tr>
            {THS.map((item, index) => (
              <th key={index}>{item.th}</th>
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
      </table></>,
  },
];

export function USDYieldPageDetails2() {
  return (
    <div className={styles.faqsWrapper}>
      <div className={cn("title-4", styles.faqsTitle)}>FAQ</div>
      <div className="faq-box">
        <FaqList items={FAQ_ITEMS} />
      </div>
      <div>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/article/Pertanyaan-Seputar-USD-Yield" target="_blank">Lihat Semua Pertanyaan</PageLink>
        </div>
      </div>
    </div>
  );
}
