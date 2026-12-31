"use client";

import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import styles from "./pocket.module.css";
import tabStyles from "../../shared/styles/tab-section.module.css";

const COLLECTIONS = [
  {
    label: "Saham AS",
    pockets: [
      { image: "collectionPocket1.webp", title: "Hello California", description: "Perusahaan FAANG yang memimpin kemajuan teknologi." },
      { image: "collectionPocket2.webp", title: "Tech Giants", description: "Perusahaan teknologi global dengan pertumbuhan pesat dalam bidang transformasi digital." },
      { image: "collectionPocket3.webp", title: "The Future is AI", description: "Manfaatkan potensi perkembangan pesat AI untuk kesuksesan finansialmu." },
      { image: "collectionPocket4.webp", title: "Dividend Enablers", description: "Buka jalan menuju kekayaanmu dengan saham yang menawarkan hasil dividen yang konsisten." },
      { image: "collectionPocket5.webp", title: "Sporting Success", description: "Jadi juara di pasar dengan saham perlengkapan olahraga dan gapai kemenangan besarmu." },
      { image: "collectionPocket6.webp", title: "E-Commerce Express", description: "Sambut masa depan para raksasa dagang yang memiliki pertumbuhan pesat." },
      { image: "collectionPocket7.webp", title: "EVolutionary Portfolio", description: "Raih potensi kesuksesan investasi dengan saham kendaraan listrik yang berperforma baik." },
      { image: "collectionPocket8.webp", title: "The Big Bites", description: "Perusahaan penyedia makanan dan minuman yang mendominasi pasar." },
      { image: "collectionPocket9.webp", title: "Social Capital", description: "Ikuti keseruan media sosial dan tingkatkan posisimu di pasar dengan para pelopor tren viral." },
      { image: "collectionPocket10.webp", title: "Passport to Profits", description: "Mulai perjalanan menguntungkan dengan saham perusahaan tour dan travel." },
      { image: "collectionPocket11.webp", title: "Healthy Returns", description: "Majukan industri kesehatan, maksimalkan kekayaan." },
      { image: "collectionPocket12.webp", title: "The Kings of Wall street", description: "Perusahaan keuangan teratas yang memimpin pasar." },
      { image: "collectionPocket13.webp", title: "The Scene Stealers", description: "Perusahaan media dengan kapitalisasi pasar yang besar secara global." },
    ],
  },
  {
    label: "Crypto",
    pockets: [
      { image: "collectionPocket14.webp", title: "MVPs of Crypto", description: "Bangun portofolio dengan aset crypto terbaik—market cap tinggi, performa baik, dan keuntungan stabil." },
      { image: "collectionPocket15.webp", title: "Champ in Swaps", description: "Koleksi crypto di protokol peer-to-peer yang terdesentralisasi secara anonim. Crypto yang sesungguhnya." },
      { image: "collectionPocket16.webp", title: "The DeFi Playmaker", description: "Investasi di protokol pinjam-meminjam yang paling populer. Koleksi crypto dengan insentif menarik." },
      { image: "collectionPocket17.webp", title: "Ecosystem Builder", description: "Ambil bagian dalam memajukan masa depan crypto. Investasi di crypto dengan jaringan dan platform terluas." },
      { image: "collectionPocket18.webp", title: "Rising Star", description: "Koleksi yang paling diincar. Koleksi crypto yang merealisasikan blockchain untuk saling berinteraksi." },
    ],
  },
];

export function PocketCollections() {
  const [active, setActive] = useActiveStep(COLLECTIONS.length);
  return (
    <>
      <div className={styles.sliderContainer}>
        <div className={cn("title-4", styles.heading)}>Koleksi Pocket Kami</div>
        <div className={styles.tabsContainer}>
          <div className={tabStyles.tabsContainer}>
            <div className={tabStyles.tabsWrapper}>
              {COLLECTIONS.map(({ label }, index) => (
                <button key={label} type="button" className={cn(tabStyles.tab, index === active && tabStyles.tabActive)} aria-pressed={index === active} onClick={() => setActive(index)}>{label}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.sliderBox}>
        <div className="overFlowPadding">
          <Carousel key={active} options={{ arrows: true, type: "loop", gap: "24px", perPage: 5.5, drag: "free", breakpoints: { "600": { perPage: 1 }, "900": { perPage: 3, gap: "1rem" } } }}>
            {COLLECTIONS[active].pockets.map((pocket) => (
              <CarouselSlide key={pocket.image}>
                <PageImage file={pocket.image} width={240} height={128} />
                <div className={styles.cardContent}>
                  <div className={styles.sliderTitle}>{pocket.title}</div>
                  <div className={cn("body-text", styles.slideDescription)}>{pocket.description}</div>
                </div>
              </CarouselSlide>
            ))}
          </Carousel>
        </div>
      </div>
    </>
  );
}
