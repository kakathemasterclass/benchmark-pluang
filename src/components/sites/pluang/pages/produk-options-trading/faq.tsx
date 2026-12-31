import { PageLink } from "../../shared/page-link";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import styles from "./faq.module.css";

const DIVS = [
  {
    p: "Saham Acuan",
    lis: [
      { li: "1 saham mewakili 1 unit" },
      { li: "Tanpa leverage" },
      { li: "Tidak akan kedaluwarsa" },
    ],
  },
  {
    p: "Options",
    lis: [
      { li: "1 kontrak mewakili 100 saham" },
      { li: "Leverage tinggi" },
      { li: "Kedaluwarsa pada tanggal yang ditentukan" },
    ],
  },
];

const LIS = [
  { li: "Tentu saja! Kamu tidak perlu khawatir karena Options Trading di Pluang telah teregulasi dan didasari harga saham AS di pasar." },
  {
    li: <>{"Options Trading difasilitasi oleh PT PG Berjangka yang berizin dan diawasi oleh OJK untuk produk derivatif keuangan dengan aset dasar berupa Efek. Transaksi dicatat pada JFX dan KBI. PT PG Berjangka juga bekerja sama dengan pialang luar negeri yang berlisensi dan diawasi oleh SEC dan OCC. "}<PageLink href="/en/keamanan">Pelajari lebih lanjut</PageLink>.</>,
  },
  { li: "Options Trading semakin diminati secara global, dengan total transaksi mencapai 84 miliar kontrak pada tahun 2023." },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Options?",
    answer: "Options adalah kontrak yang memberikan kamu hak, namun bukan kewajiban, untuk membeli atau menjual aset pada harga yang telah ditetapkan sebelum waktu tertentu. Di Pluang, Options Trading tersedia untuk Saham AS dan ETF pilihan.",
  },
  {
    question: "Apa perbedaan Options dengan saham?",
    answer: <>Ada beberapa perbedaan antara Options dan saham acuannya:<br /><div className="listBox_main">
        {DIVS.map((item, index) => (
          <div key={index} className="listBox">
            <p>{item.p}</p>
            <ul>
              {item.lis.map((item, index) => (
                <li key={index}>{item.li}</li>
              ))}
            </ul>
          </div>
        ))}
      </div></>,
  },
  {
    question: "Jam berapa Options dapat diperdagangkan?",
    answer: "Options memiliki jam trading yang sama seperti jam trading Saham AS pada umumnya. Biasanya, pasar dibuka dari hari Senin hingga Jumat pukul 21:30–04:00 WIB atau 20:30–03:00 WIB selama Daylight Saving, kecuali hari libur nasional AS. Daylight Saving selanjutnya dijadwalkan untuk mulai pada 9 Maret 2025 dan berakhir pada 2 November 2025.",
  },
  {
    question: "Apakah Options Trading di Pluang aman?",
    answer: (
      <ul style={{ marginTop: "0" }}>
        {LIS.map((item, index) => (
          <li key={index}>{item.li}</li>
        ))}
      </ul>
    ),
  },
  {
    question: "Apakah terdapat biaya Options Trading?",
    answer: <>{"Kamu bisa menikmati biaya transaksi gratis hingga $30 selama 30 hari sejak transaksi options pertama kamu. Untuk informasi lebih lanjut mengenai biaya transaksi options, "}<PageLink href="/biaya">klik disini.</PageLink></>,
  },
];

export function Faq() {
  return (
    <div className="body-container">
      <div className={styles.faqsTitle}>FAQ</div>
      <FaqList items={FAQ_ITEMS} classNames={{ accordion: styles.faqBackgroundColor, icon: styles.arrowIcon, title: styles.title, details: styles.descriptionColor }} />
      <div className={styles.faqsButtonWrapper}>
        <div className={styles.faqsLinkContainer}>
          <PageLink className={styles.faqsLink} href="https://faq.pluang.com/s/topic/0TO5j000000LWSVGA4/saham-as" target="_blank">
            <button className={styles.faqsButton} type="button">Lihat Semua Pertanyaan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
