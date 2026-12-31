import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { LearnMoreIcon } from "../../shared/page-icons";
import indonesiaSahamPageStyles from "./indonesia-saham-page.module.css";
import articleSliderSectionStyles from "../../shared/styles/article-slider-section.module.css";

const CARD_LINKS = [
  {
    href: "/akademi/pelajari/saham-indonesia/apa-itu-saham",
    image: "66cd7e0e1934c0ffdade90cf-mknpbjoysccp8ysk2f-IDSS-Education-A.webp",
    cardText: "Apa Itu Saham? Memahami Dasar Investasi di Pasar Modal Indonesia",
    p: <span style={{ fontWeight: "400" }}>Artikel ini akan memandu Sobat Cuan memahami apa itu saham, khususnya saham Indonesia,bagaimana cara kerjanya di pasar modal, dan mengapa saham Indonesia bisa menjadi pilihan investasi yang menarik.</span>,
  },
  {
    href: "/akademi/pelajari/saham-indonesia/tipe-saham",
    image: "66cd7e0e1934c0ffdade90cf-mknpeye20f1g221tde16-IDSS-Education.webp",
    cardText: "Mengenal Berbagai Tipe Saham: Blue Chip, Growth, dan Value Stocks",
    p: "Mengenal tipe saham Indonesia yang tersedia di Pasar Modal adalah salah satu langak penting untuk mulai perjalanan investasi saham Indonesia. Baca selangkapnya di sini!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/indeks-saham",
    image: "66cd7e0e1934c0ffdade90cf-mknpist5nbwkd2gytcm-IDSS-Education-.webp",
    cardText: "Apa Itu Indeks Saham? Memahami Barometer Pasar Modal",
    p: <><span style={{ fontWeight: "400" }}>{"Setelah mengenal jenis-jenis saham, sekarang mari kita bahas tentang "}</span>indeks saham. Cek selengkapnya di sini!</>,
  },
  {
    href: "/akademi/pelajari/saham-indonesia/bursa-efek-indonesia",
    image: "66cd7e0e1934c0ffdade90cf-mknq4kphkl1ayyqojw-IDSS-Education-A.webp",
    cardText: "Mengenal Lebih Dekat Pasar Saham Indonesia: Bursa Efek Indonesia (BEI)",
    p: <><span style={{ fontWeight: "400" }}>{"Sebagai investor di pasar saham Indonesia, sangat penting untuk memahami \"tempat\" di mana seluruh transaksi jual-beli saham terjadi: Bursa Efek Indonesia (BEI), atau yang biasa juga disebut "}</span><strong>Indonesia Stock Exchange (IDX)</strong><span style={{ fontWeight: "400" }}>.</span></>,
  },
  {
    href: "/akademi/pelajari/saham-indonesia/apa-yang-menggerakan-harga-saham",
    image: "mlj3ht25t7rzx6ygg8p_IDSS-Education-Article-Cover-5.webp",
    cardText: "Apa yang Menggerakkan Harga Saham? ",
    p: "Apa sih yang sebenarnya menyebabkan harga saham bisa bergerak naik atau turun? Yuk kita bahas di sini!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/cara-pilih-saham-yang-tepat",
    image: "mlj3qnr0eo19pmy5ics_IDSS-Education-Article-Cover-6.webp",
    cardText: "Cara Memilih Saham yang Tepat",
    p: "Mungkin Sobat Cuan masih bingung bagaimana cara memilih saham yang tepat. Yuk simak di sini cara memilih saham yang tepat untuk kamu!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/risiko-investasi-saham",
    image: "mlj57p52oyvq328lgrf_IDSS-Education-Article-Cover-7.webp",
    cardText: "Risiko Investasi Saham dan Strategi Kelola untuk Pemula",
    p: "Seluruh instrumen investasi pasti memiliki risikonya. Simak di sini untuk cari tahu bagaimana cara untuk mengelola risiko investasi saham!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/istilah-penting-dunia-saham",
    image: "mlj59ud6l5a3mkwn4t_IDSS-Education-Article-Cover-8.webp",
    cardText: "Kamus Investor: Istilah-Istilah Penting dalam Dunia Saham",
    p: "Dalam dunia saham Indonesia banyak istilah-istilah unik yang perlu kamu ketahui. Simak di sini untuk tahu pengertiannya!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/mengenal-IPO",
    image: "mlj5gcrldelr535fey_IDSS-Education-Article-Cover-9.webp",
    cardText: "Mengenal IPO: Peluang Emas Investor untuk Memiliki Saham Perdana",
    p: "Apa sih IPO dan bagaimana kamu bisa memanfaatkannya? Simak di sini untuk ketahui lebih lanjut!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/mengenal-aksi-korporasi",
    image: "mlj71c9pt1tmn0ti2xl_IDSS-Education-Article-Cover-10.webp",
    cardText: "Mengenal Aksi Korporasi: Peristiwa Penting yang Mempengaruhi Saham dan Strategi Investasi",
    p: "Apa sih stock split, right issue, shares buyback dan terminologi aksi korporasi lainnya? Yuk simak di sini!",
  },
  {
    href: "/akademi/pelajari/saham-indonesia/cara-trading-saham-indonesia-di-pluang",
    image: "mlj7ak2ik3rdsvfds9_IDSS-Education-Article-Cover-11.webp",
    cardText: "Cara Trading Saham Indonesia di Pluang",
    p: "Nah setelah sudah kita bahas dasar-dasar dari investasi saham Indonesia, sekarang kita bahas cara trading-nya di Pluang yuk!",
  },
];

export function ArticleSliderSection() {
  return (
    <div className="body-container">
      <div className={articleSliderSectionStyles.container}>
        <div className={articleSliderSectionStyles.titleSection}>
          <h2 className={cn(articleSliderSectionStyles.title, indonesiaSahamPageStyles.titleSection)}>Pelajari lebih lanjut tentang Saham Indonesia</h2>
        </div>
        <div className={articleSliderSectionStyles.sliderSection}>
          <div className={articleSliderSectionStyles.sliderContainer}>
            <div className={cn(articleSliderSectionStyles.sliderWrapper, indonesiaSahamPageStyles.sliderWrapper)}>
              <Carousel options={{ arrows: true, type: "loop", gap: "1rem", perPage: 2, drag: "free", focus: 0, breakpoints: {"900":{"perPage":1}} }}>
                {CARD_LINKS.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={articleSliderSectionStyles.cardLink} href={item.href}>
                      <div className={cn(articleSliderSectionStyles.card, indonesiaSahamPageStyles.cardSection)}>
                        <div className={articleSliderSectionStyles.cardImage}>
                          <PageImage file={item.image} width={120} height={70} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                        </div>
                        <div className={cn("subtitle-1", articleSliderSectionStyles.cardTitle, indonesiaSahamPageStyles.cardText)}>{item.cardText}</div>
                        <div className={cn(articleSliderSectionStyles.cardDescription, indonesiaSahamPageStyles.cardText)}>
                          <p>{item.p}</p>
                        </div>
                        <div className={articleSliderSectionStyles.cardAction}>
                          <span className={cn(articleSliderSectionStyles.learnMoreText, indonesiaSahamPageStyles.learnMore)}>Baca selengkapnya</span>
                          <LearnMoreIcon style={{ display: "block" }} />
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
