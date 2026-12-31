import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { LearnMoreTextIcon } from "../../shared/page-icons";
import styles from "../../shared/styles/article-slider-section.module.css";

const CARD_LINKS = [
  {
    href: "/akademi/pelajari/futures-101/apa-itu-crypto-futures",
    image: "m6zzh7v8pvhlgagrkd-CryptoFutures_EduArticle_02_WhatAreCrypto.webp",
    cardTitle: "Apa itu Crypto Futures?",
    p: "Crypto Futures sudah ramai sekali dibicarakan. Ingin tahu semuanya tentang Crypto Futures? Mulai pelajari di sini!",
  },
  {
    href: "/akademi/pelajari/futures-101/terminologi-umum-crypto-futures",
    image: "m74fxun2xoxdgiv0t7e-CryptoFutures_EduArticle_03_Glossary.webp",
    cardTitle: "Terminologi Umum Crypto Futures",
    p: "Jangan takut sama bahasa baru yang ada di Crypto Futures! Kenali semuanya di sini! ",
  },
  {
    href: "/akademi/pelajari/futures-101/apa-itu-long-short",
    image: "m6zzu8muvn9psjrtkqc-CryptoFutures_EduArticle_04_LongShort.webp",
    cardTitle: "Apa itu Long & Short?",
    p: "Membuka posisi dua arah menjadi keuntungan Crypto Futures. Yuk cari tau caranya! ",
  },
  {
    href: "/akademi/pelajari/futures-101/leverage-crypto-futures",
    image: "m74gr36ihesq91tr1lj-CryptoFutures_EduArticle_05_Leverage-.webp",
    cardTitle: "Apa itu Leverage di Crypto Futures?",
    p: "Trading Crypto Futures bisa dimulai dengan modal yang kecil! Pelajari caranya di sini.",
  },
  {
    href: "/akademi/pelajari/futures-101/apa-itu-margin",
    image: "m74j0b6j93am9o8rv1-CryptoFutures_EduArticle_06_Margin.webp",
    cardTitle: "Apa itu Margin?",
    p: <span style={{ fontWeight: "400" }}>Penting untuk menilai risiko sebelum membuka posisi di Crypto Futures. Cari tahu caranya.</span>,
  },
  {
    href: "/akademi/pelajari/futures-101/apa-itu-funding-rate",
    image: "m74j2wcbm9rv911is1b-CryptoFutures_EduArticle_07_Funding-Rate.webp",
    cardTitle: "Apa itu Funding Rate?",
    p: <><span style={{ fontWeight: "400" }}>{"Memantau Funding Rate adalah kunci untuk mengelola "}</span><em><span style={{ fontWeight: "400" }}>trading</span></em><span style={{ fontWeight: "400" }}>{" dengan efektif. Pelajari selengkapnya."}</span></>,
  },
  {
    href: "/akademi/pelajari/futures-101/apa-itu-hedging-crypto-futures",
    image: "m74j7e5eqmp5r319k6-CryptoFutures_EduArticle_08_Hedging-Strat.webp",
    cardTitle: "Apa itu Hedging & Strategi Hedging",
    p: "Hedging menjadi strategi yang sangat bermanfaat untuk kamu yang ingin menjaga posisi Spot! Simak selengkapnya!",
  },
  {
    href: "/akademi/pelajari/futures-101/manajemen-risiko-crypto-futures",
    image: "m74ja28hz0yuybuh46-CryptoFutures_EduArticle_09_Risk-Manageme.webp",
    cardTitle: "Manajemen Risiko di Crypto Futures",
    p: <><span style={{ fontWeight: "400" }}>{"Manajemen risiko adalah dasar keberhasilan jangka panjang dalam "}</span><em><span style={{ fontWeight: "400" }}>trading</span></em><span style={{ fontWeight: "400" }}>{" Crypto Futures. Pelajari caranya."}</span></>,
  },
  {
    href: "/akademi/pelajari/futures-101/skenario-crypto-futures",
    image: "m74kzc8on00ukumnhxo-CryptoFutures_EduArticle_12_Scenarios-Cr.webp",
    cardTitle: "Skenario di Crypto Futures",
    p: <>{"Pahami "}<em>{"bigger picture "}</em>dan bagaimana semuanya bekerja di Crypto Futures. Baca lebih lanjut.</>,
  },
  {
    href: "/akademi/pelajari/futures-101/cara-trading-futures",
    image: "m78kaumm1g2ihtlctvn-CryptoFutures_EduArticle_10_How-To-Trade.webp",
    cardTitle: "Cara Trading Crypto Futures di Pluang",
    p: "Gak pusing navigasi Crypto Futures di Aplikasi Pluang! Baca di sini untuk tau selengkapnya!",
  },
  {
    href: "/akademi/pelajari/futures-101/apa-itu-mode-margin",
    image: "defaultImage2.webp",
    cardTitle: "Apa itu Mode Margin?",
    p: <span style={{ fontWeight: "400" }}>Pemilihan Mode Margin sebaiknya disesuaikan dengan tujuan dan strategi trading kamu. Pelajari mode-mode margin yang ada di Crypto Futures di sini!</span>,
  },
];

export function ArticleSliderSection() {
  return (
    <div className="body-container">
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <h2 className={styles.title}>Pelajari lebih lanjut tentang Crypto Futures</h2>
        </div>
        <div className={styles.sliderSection}>
          <div className={styles.sliderContainer}>
            <div className={styles.sliderWrapper}>
              <Carousel options={{ arrows: true, type: "loop", gap: "1rem", perPage: 2, drag: "free", focus: 0, breakpoints: {"900":{"perPage":1}} }}>
                {CARD_LINKS.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={styles.cardLink} href={item.href}>
                      <div className={styles.card}>
                        <div className={styles.cardImage}>
                          <PageImage file={item.image} width={120} height={70} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                        </div>
                        <div className={cn("subtitle-1", styles.cardTitle)}>{item.cardTitle}</div>
                        <div className={styles.cardDescription}>
                          <p>{item.p}</p>
                        </div>
                        <div className={styles.cardAction}>
                          <span className={styles.learnMoreText}>Learn More</span>
                          <LearnMoreTextIcon style={{ display: "block" }} />
                        </div>
                      </div>
                    </PageLink>
                  </CarouselSlide>
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
