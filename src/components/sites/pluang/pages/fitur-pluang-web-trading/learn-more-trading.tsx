import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./learn-more-trading.module.css";

const CARDS = [
  {
    href: "/akademi/pelajari/panduan-dasar-UI",
    image: "ly2ps62pit1m0q7tuf-1-_Panduan_Dasar_UI_Pluang_Web_Trading_1_.webp",
    cardTitle: "Panduan Dasar UI Pluang Web Trading",
    ps: [
      {
        p: <><span style={{ fontWeight: "400" }}>{"Hai Sobat Cuan, platform web trading Pluang dirancang untuk memudahkan kamu membeli dan menjual aset secara "}</span><em><span style={{ fontWeight: "400" }}>online</span></em><span style={{ fontWeight: "400" }}>{". Panduan ini akan memberikan pemahaman dasar tentang elemen umum yang akan kamu temukan pada "}</span><em><span style={{ fontWeight: "400" }}>user interface</span></em><span style={{ fontWeight: "400" }}>{" (UI) web Pluang."}</span></>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/account-management",
    image: "ly2puf20ckmg6xm5dt-2-_Account_Management_1000x589.webp",
    cardTitle: "Account Management ",
    ps: [
      {
        p: <><span style={{ fontWeight: "400" }}>{"Hai Sobat Cuan, platform web trading Pluang dirancang untuk memudahkan kamu membeli dan menjual aset secara "}</span><em><span style={{ fontWeight: "400" }}>online</span></em><span style={{ fontWeight: "400" }}>{". Panduan ini akan memberikan pemahaman dasar tentang elemen umum yang akan kamu temukan pada "}</span><em><span style={{ fontWeight: "400" }}>user interface</span></em><span style={{ fontWeight: "400" }}>{" (UI) web Pluang."}</span></>,
      },
      {
        p: <span style={{ fontWeight: "400" }}>Yuk, kenali lebih jauh fitur dan UI web Pluang untuk memudahkan aktivitas investasimu!</span>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/indikator-dan-chart-drawing",
    image: "ly2pw7u7ra1q7c66vri-3-_Indikator__Chart_Drawing_1000x589.webp",
    cardTitle: "Indikator dan Chart Drawing",
    ps: [
      {
        p: <span style={{ fontWeight: "400" }}>Platform web trading dapat kamu manfaatkan sebagai instrumen analisis teknikal. Melalui platform ini, kamu dapat melakukan analisis layaknya trader profesional dengan hanya berbekal browser web.</span>,
      },
      { p: " " },
      {
        p: <span style={{ fontWeight: "400" }}>Kamu dapat menggunakan Pluang web trading untuk memvisualisasikan data histori pasar finansial, menjelaskan kompleksitas kondisi pasar dan mengaplikasikan segudang analisis teknikal untuk membantu kamu membuat keputusan finansial terbaik. Yuk, simak caranya!</span>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/price-alerts",
    image: "ly2pxp9nv7d8hliskc-4-_Price_Alert_1000x589.webp",
    cardTitle: "Price Alerts",
    ps: [
      {
        p: <><em><span style={{ fontWeight: "400" }}>Price Alerts</span></em><span style={{ fontWeight: "400" }}>{" adalah fitur yang berguna di Pluang Web Trading untuk membantu kamu memantau pergerakan harga dan mendapatkan notifikasi saat kondisi tertentu terpenuhi. Gunakan fitur ini dengan bijak dan terapkan strategi trading yang sesuai dengan profil risiko kamu."}</span></>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/membuat-order-dan-eksekusi",
    image: "ly2pyl4uw8lvulsqmk-5-_Membuat_Order_dan_Eksekusi_1000x589.webp",
    cardTitle: "Membuat Order dan Eksekusi",
    ps: [
      {
        p: <><span style={{ fontWeight: "400" }}>{"Pluang Web Trading kini dilengkapi dengan fitur "}</span><em><span style={{ fontWeight: "400" }}>trade on chart</span></em><span style={{ fontWeight: "400" }}>{" yang lebih canggih loh, Sobat Cuan. Sambil melakukan analisis di "}</span><em><span style={{ fontWeight: "400" }}>chart</span></em><span style={{ fontWeight: "400" }}>{", kamu bisa langsung memasang "}</span><em><span style={{ fontWeight: "400" }}>order</span></em><span style={{ fontWeight: "400" }}>{" aset yang kamu mau dengan tipe "}</span><em><span style={{ fontWeight: "400" }}>market order</span></em><span style={{ fontWeight: "400" }}>{" maupun "}</span><em><span style={{ fontWeight: "400" }}>advanced order</span></em><span style={{ fontWeight: "400" }}>{"! "}</span></>,
      },
      {
        p: <><span style={{ fontWeight: "400" }}>{"Kamu dapat memanfaatkan market order untuk eksekusi transaksi yang ringkas dan cepat. Selain itu, terdapat juga fitur advanced order yang memungkinkan kamu menerapkan "}</span><em><span style={{ fontWeight: "400" }}>limit</span></em><span style={{ fontWeight: "400" }}>{" dan "}</span><em><span style={{ fontWeight: "400" }}>stop</span></em><span style={{ fontWeight: "400" }}>{" serta perpaduan keduanya pada order kamu. Fitur ini menawarkan pelayanan transaksi yang lebih cepat dan aman bagi kamu pengguna setia platform Pluang."}</span></>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/laporan",
    image: "ly2pzdjg3yzzif09olf-6-_Laporan_1000x589.webp",
    cardTitle: "Laporan",
    ps: [
      {
        p: <><span style={{ fontWeight: "400" }}>Pluang Web Trading menyediakan 2 jenis laporan yang dapat kamu unduh melalui fitur ini, yakni</span><em><span style={{ fontWeight: "400" }}>{" transaction history "}</span></em><span style={{ fontWeight: "400" }}>{"dan "}</span><em><span style={{ fontWeight: "400" }}>{"tax reports. "}</span></em><span style={{ fontWeight: "400" }}>
                                {"Fitur ini memungkinkan kamu untuk mengekspor "}
                                <em>transaction history</em>
                                {" dalam file berformat comma separated values (*.csv) dan "}
                                <em>{"tax reports "}</em>
                                dalam format PDF yang dapat kamu unduh dengan mudah.
                              </span></>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/perbandingan-pluang-dan-tradingview",
    image: "ly2q0abh5drdodgzyfe-7-_Pluang_Web_Trading_vs-_TradingView_10.webp",
    cardTitle: "Pluang Web Trading vs. TradingView",
    ps: [
      {
        p: <><span style={{ fontWeight: "400" }}>{"Pluang Web Trading yang kini telah didukung oleh platform TradingView hadir dengan sejumlah keunggulan bagi "}</span><em><span style={{ fontWeight: "400" }}>trader</span></em><span style={{ fontWeight: "400" }}>{" profesional yang menginginkan "}</span><em><span style={{ fontWeight: "400" }}>platform trading</span></em><span style={{ fontWeight: "400" }}>{" dengan fitur lengkap namun tetap fleksibel. Kamu dapat mengakses berbagai jenis grafik dan indikator aset-aset investasi incaranmu lewat web maupun aplikasi mobile"}</span></>,
      },
    ],
  },
];

export function LearnMoreTrading() {
  return (
    <div className={styles.section}>
      <div className={styles.titleCol}>
        <div className={styles.titleCard}>
          <div className={styles.title}>Pelajari lebih lanjut tentang Pluang Web Trading</div>
        </div>
      </div>
      <div className={styles.sliderCol}>
        <div className={styles.sliderWrap}>
          <Carousel options={{ arrows: true, type: "loop", gap: "1rem", perPage: 2, drag: "free", focus: 0, breakpoints: {"600":{"perPage":1}} }}>
            {CARDS.map((item, index) => (
              <CarouselSlide key={index}>
                <PageLink className={styles.card} href={item.href}>
                  <div className={styles.cardImage}>
                    <PageImage file={item.image} width={120} height={70} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div className={styles.cardTitle}>{item.cardTitle}</div>
                  <div className={styles.cardDescription}>
                    {item.ps.map((item, index) => (
                      <p key={index}>{item.p}</p>
                    ))}
                  </div>
                  <div className={styles.cardAction}>
                    <span className={styles.cardLink}>
                      Pelajari lebih lanjut
                      <PageImage file="rightArrowPurple.webp" width={8} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                    </span>
                  </div>
                </PageLink>
              </CarouselSlide>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
}
