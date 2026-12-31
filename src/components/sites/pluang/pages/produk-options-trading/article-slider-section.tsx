import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { LearnMoreTextIcon } from "../../shared/page-icons";
import styles from "../../shared/styles/article-slider-section.module.css";

const CARD_LINKS = [
  {
    href: "/akademi/pelajari/options-trading/apa-itu-options-trading",
    image: "m20b98atshkallz4mv-Option-Article-Cover-1.webp",
    cardTitle: "Apa itu Options Trading?",
    ps: [
      {
        p: "Ringkasan singkat: Options adalah kontrak yang memberi hak — bukan kewajiban — untuk membeli (call) atau menjual (put) aset acuan pada harga tertentu (strike price) sebelum tanggal kedaluwarsa, dengan membayar premi di muka. Kerugian pembeli options terbatas pada premi yang dibayarkan, namun options adalah produk berisiko tinggi dan kompleks yang tidak cocok untuk semua investor.",
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/terminologi-umum-options-trading",
    image: "m20b9y5yh15kj6jaey-Option-Article-Cover-2.webp",
    cardTitle: "Terminologi Umum Options Trading",
    ps: [
      {
        p: <><em><span style={{ fontWeight: "400" }}>{"Options trading "}</span></em><span style={{ fontWeight: "400" }}>berkisar pada beberapa istilah fundamental yang membentuk instrumen keuangan ini. Yuk cari tahu disini!</span></>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/cara-trading-options-di-pluang",
    image: "m20ba7vzyr1gej3x4js-Option-Article-Cover-3.webp",
    cardTitle: "Cara Trading Options di Pluang",
    ps: [
      {
        p: <>{"Mau mulai "}<em>trading options</em>{" tapi belum tahu caranya? Yuk pelajari cara "}<em>trading options</em>{" di aplikasi Pluang disini!"}</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/options-vs-spot",
    image: "m20banndl5u377kkyj-Option-Article-Cover-5.webp",
    cardTitle: "Options vs Spot",
    ps: [
      { p: "Jawaban singkat:" },
      {
        p: "•      Spot: beli/jual aset langsung di harga pasar saat ini, tanpa leverage, cocok untuk kepemilikan segera atau investasi jangka panjang",
      },
      {
        p: "•      Options: kontrak hak (bukan kewajiban) dengan leverage dan risiko terbatas pada premi, cocok untuk hedging, spekulasi terarah, atau strategi bearish",
      },
      { p: "•      Options lebih rumit dan punya tanggal kedaluwarsa; spot lebih sederhana tapi tidak punya perlindungan hedging bawaan" },
      { p: "•      Pilihan tergantung horizon waktu, toleransi risiko, dan apakah kamu butuh kepemilikan aset secara langsung" },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/options-vs-futures",
    image: "m20bayit9p9q5siva35-Option-Article-Cover-4.webp",
    cardTitle: "Options vs Futures",
    ps: [
      {
        p: "Options dan futures sama-sama kontrak derivatif yang nilainya mengikuti pergerakan harga underlying asset, tetapi keduanya berbeda secara mendasar dalam hal kewajiban. Options memberi hak—bukan kewajiban—untuk membeli atau menjual aset pada harga tertentu, sehingga kerugian pembeli options terbatas pada premi yang dibayarkan. Futures justru mewajibkan kedua pihak menyelesaikan transaksi pada harga dan tanggal yang telah disepakati, sehingga potensi kerugiannya tidak dibatasi oleh premi. Artikel ini membahas perbedaan utama, potensi keuntungan-kerugian, persamaan, risiko, serta kapan masing-masing instrumen lebih cocok digunakan.",
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/long-call-dan-long-put",
    image: "m20bba84jc2gdel5ldk-Option-Article-Cover-6.webp",
    cardTitle: "Long Call dan Long Put Options",
    ps: [
      {
        p: <><em>{"Long call "}</em>{"dan "}<em>long put</em>{" "}<em>options</em>{" adalah salah satu cara "}<em>{"trading options "}</em>{"paling "}<em>basic</em>. Yuk pelajari disini untuk tahu gimana caranya!</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/elemen-harga-options",
    image: "m20bbrn75pjiotue5p-Option-Article-Cover-7.webp",
    cardTitle: "Elemen Harga Options",
    ps: [
      {
        p: <>{"Pilihan kontrak "}<em>{"options "}</em>ada banyak dan beda-beda harganya. Apa aja sih yang mempengaruhi perbedaan harganya? Yuk cari tahu disini!</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/options-greeks",
    image: "m20bc62chtb5l8xhr1d-Option-Article-Cover-8.webp",
    cardTitle: "Options Greeks",
    ps: [
      {
        p: <>{"Options punya indikator yang dinamakan "}<em>The Greeks</em>{". Apasih "}<em>The Greeks</em>{" itu? Yuk pelajari disini!"}</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/exercise-dan-assignment",
    image: "m20bci8ve2eyxkqqbh-Option-Article-Cover-9.webp",
    cardTitle: "Exercise dan Assignment",
    ps: [
      {
        p: <>{"Apa yang terjadi kalau kontrak "}<em>{"options "}</em>{"dieksekusi. Pelajari "}<em>{"exercise "}</em>{"dan "}<em>assignment</em>{" disini!"}</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/manajemen-risiko-options",
    image: "m20bcwg4zge65psshnf-Option-Article-Cover-10.webp",
    cardTitle: "Manajemen Risiko Options",
    ps: [
      {
        p: <><em>Options trading</em>{" sama seperti instrumen investasi lainnya punya risiko. Pelajari lebih lanjut disini untuk tahu bagaimana cara menangani risiko "}<em>trading options</em>!</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/strategi-options-trading",
    image: "m20bd72g0avsbqix1ve7-Option-Article-Cover-11.webp",
    cardTitle: "Strategi Options Trading",
    ps: [
      {
        p: <>{"Mungkin kamu bingung harus pakai strategi apa untuk "}<em>trading options</em>{". Yuk pelajari disini untuk belajar tentang strategi-strategi dasar "}<em>trading options</em>!</>,
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/apa-itu-short-options",
    image: "66cd7e0e1934c0ffdade90cf-mjchl4mfsyhj6e38z5h-KV_ShortOptions.webp",
    cardTitle: "Apa itu Short Options?",
    ps: [
      {
        p: "Short options atau selling/writing options adalah posisi dimana trader menjual kontrak options untuk mendapatkan premium di awal. Selengkapnya bisa kamu pelajari di sini!",
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/short-call-dan-short-put",
    image: "66cd7e0e1934c0ffdade90cf-mjchld2otddbwpp67f-KV_ShortOptions_.webp",
    cardTitle: "Short Call dan Short Put Options",
    ps: [
      {
        p: "Short call options adalah menjual kontrak options yang memberikan pembeli hak untuk membeli saham pada harga tertentu, sedangkan short put adalah menjual kontrak yang memberikan pembeli hak untuk menjuak saham pada harga tertentu. Selengkapnya bisa kamu baca di sini!",
      },
    ],
  },
  {
    href: "/akademi/pelajari/options-trading/risiko-short-options",
    image: "66cd7e0e1934c0ffdade90cf-mjchlmg1m978gu9ttmc-KV_ShortOptions.webp",
    cardTitle: "Risiko Short Options",
    ps: [
      {
        p: "Seperti instrumen investasi lainnya, short options juga memiliki risiko yang perlu kamu ketahui dan pahami. Simak cara memitigasi risko tersebut di sini!",
      },
    ],
  },
];

export function ArticleSliderSection() {
  return (
    <div className="body-container">
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <h2 className={styles.title}>Pelajari lebih lanjut tentang Options Trading</h2>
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
                          {item.ps.map((item, index) => (
                            <p key={index}>{item.p}</p>
                          ))}
                        </div>
                        <div className={styles.cardAction}>
                          <span className={styles.learnMoreText}>Pelajari lebih lanjut</span>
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
