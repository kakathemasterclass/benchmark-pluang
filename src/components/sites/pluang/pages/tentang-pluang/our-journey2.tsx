import { PageImage } from "../../shared/page-image";
import styles from "./our-journey.module.css";

const JOURNEY_ITEMS = [
  {
    image: "journey_2024.webp",
    title: "Era Pro Dimulai",
    boxDescription: <>{"Seiring berkembangnya kebutuhan pengguna, kami terus berinovasi. Kami meluncurkan 50 ETF dan fitur trading profesional seperti "}<b>Web Trading, PRO Features,</b>{" serta "}<b>Options</b>{" pertama di Indonesia untuk Saham AS. "}</>,
  },
  {
    image: "journey_2023.webp",
    title: "10 Juta Investor!",
    boxDescription: "Tahun penuh pencapaian. Kami berhasil membuka akses investasi bagi 10 juta pengguna, mengakuisisi PT Nilai Inti Sekuritas, menambahkan 500 Saham AS, Crypto, dan Reksa Dana, serta meluncurkan produk USD Yield pertama dengan yield tertinggi di Indonesia. ",
  },
  {
    image: "journey_2022.webp",
    title: "Tahun Lompatan Besar",
    boxDescription: <>{"Kami memperoleh pendanaan lanjutan, menghadirkan Saham AS melalui Penyaluran Amanat Nasabah ke Bursa Luar Negeri (PALN), meluncurkan fitur Leverage, serta dinobatkan sebagai "}<b>“Super App Investasi Terbaik (Best Investment Super App)”</b>{" oleh CNBC Indonesia. "}</>,
  },
  {
    image: "journey_2021.webp",
    title: "Fokus pada Pertumbuhan",
    boxDescription: "Kami menerima beberapa pendanaan baru, memperluas opsi aset crypto dengan meluncurkan Altcoins, dan memperkuat posisi sebagai platform investasi multi-aset dengan menambahkan produk Reksa Dana ke dalam platform. ",
  },
  {
    image: "journey_2020.webp",
    title: "Dunia Melambat, Kami Berakselerasi",
    boxDescription: "Saat dunia menghadapi berbagai tantangan global, kami justru mempercepat langkah. Kami memulai membuka akses ke pasar global melalui Crypto dan produk Micro E-mini S&P 500 Futures.",
  },
  {
    image: "journey_2019.webp",
    title: "Awal Baru dengan Misi yang Lebih Besar",
    boxDescription: <>{"Kami memulai sebagai Emasdigi, aplikasi investasi Emas, lalu bertransformasi menjadi "}<b>Pluang</b>{" dengan misi besar: menjadikan investasi mudah, beragam, dan terjangkau bagi setiap masyarakat Indonesia. "}</>,
  },
];

export function OurJourney2() {
  return (
    <div className={styles.journeyWrapper}>
      <div className="body-container">
        <div className={styles.overFlowScroll}>
          {JOURNEY_ITEMS.map((item, index) => (
            <div key={index} className={styles.journeyItem}>
              <div className={styles.journeyBox}>
                <div className={styles.journeyYear}>
                  <PageImage file={item.image} width={340} height={160} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
                <div className={styles.title}>{item.title}</div>
                <div className={styles.boxDescription}>{item.boxDescription}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
