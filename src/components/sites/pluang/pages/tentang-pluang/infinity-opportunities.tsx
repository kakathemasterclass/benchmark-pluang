import { PageImage } from "../../shared/page-image";
import styles from "./infinity-opportunities.module.css";

const GRID_ITEMS = [
  {
    subtitle: "Jutaan Peluang dalam Genggaman",
    subtitleDescription: "Akses 2,000+ aset termasuk 650+ Saham AS & ETF, 620+ Crypto, 950+ Saham Indonesia, Emas, dan Reksa Dana.",
    image: "allopportunitiesAsetsIcon.webp",
  },
  {
    subtitle: "Jadi Pro di Market ",
    subtitleDescription: "Options Trading, Crypto Futures, Leverage, Pro Features, dan Web Trading. ",
    image: "mastermarketIcon.webp",
  },
  {
    subtitle: "Mengoptimalkan Investasimu ",
    subtitleDescription: "Lengkapi dengan Akademi Pluang, Pluang Inspire, dan Berita Terbaru.",
    image: "investmentIcon.webp",
  },
];

export function InfinityOpportunities() {
  return (
    <div className="body-container">
      <div className={styles.infinityContent}>
        <div className={styles.heading}>Satu Pluang, Jutaan Peluang</div>
        <div className={styles.description}>Bagi 99% masyarakat Indonesia, tantangan finansial adalah bagian dari hidup. Kesenjangan itu nyata—tapi peluang pun selalu ada. Kami percaya, investasi yang kamu lakukan hari ini bisa menentukan hari esokmu. Saatnya membangun kesejahteraan finansial lintas generasi. #BukaPluang sekarang.</div>
      </div>
      <div className={styles.grid}>
        {GRID_ITEMS.map((item, index) => (
          <div key={index} className={styles.gridItem}>
            <div className={styles.opportunititesBox}>
              <div className={styles.headingHeight}>
                <div className={styles.subtitle}>{item.subtitle}</div>
                <div className={styles.subtitleDescription}>{item.subtitleDescription}</div>
              </div>
              <div className={styles.opportunititesImage}>
                <PageImage file={item.image} width={180} height={180} alt="Platform Pluang - investasi kripto, saham, dan emas" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
