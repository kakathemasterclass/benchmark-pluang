import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { LearnMoreIcon } from "../../shared/page-icons";
import leveragePageStyles from "./leverage-page.module.css";
import articleSliderSectionStyles from "../../shared/styles/article-slider-section.module.css";

const CARD_LINKS = [
  {
    href: "/akademi/pelajari/leverage-101/apa-itu-leverage",
    image: "laajkbm72i362h7s1tb-LEVERAGE_APA-ITU-LEVERAGE-01.webp",
    cardText: "Apa Itu Leverage dan Bagaimana Cara Kerjanya? Jenis, Rumus, dan Risiko",
    p: <><strong id="docs-internal-guid-2e24b2e7-7fff-6157-eed5-4d552677d41f">{"Leverage adalah penggunaan dana pinjaman untuk mengendalikan aset yang nilainya lebih besar daripada modal sendiri. "}</strong>{"Istilah ini berasal dari kata lever atau pengungkit: dengan modal kecil, kamu bisa \"mengangkat\" nilai aset yang jauh lebih besar. Ada 4 langkah untuk menghitung rasio leverage — kumpulkan data utang dan ekuitas, hitung DER, hitung DAR, lalu bandingkan dengan rata-rata industri. Panduan ini membahas pengertian, cara kerja, jenis, rumus, hingga risiko leverage untuk keuangan pribadi, bisnis, dan investasi di Indonesia."}</>,
  },
  {
    href: "/akademi/pelajari/leverage-101/manfaat-investasi-leverage",
    image: "laajlfnn2ronn9yxuw5-LEVERAGE_MANFAAT-LEVERAGE-04.webp",
    cardText: "Manfaat Investasi Leverage",
    p: <><span style={{ fontWeight: "400" }}>Sobat Cuan mungkin tertarik berkecimpung di skema leverage lantaran bisa memperluas keterpaparanmu atas suatu aset (</span><em><span style={{ fontWeight: "400" }}>exposure</span></em><span style={{ fontWeight: "400" }}>) dengan modal yang “biasa-biasa aja”. Namun, apakah ada manfaat lain yang bisa kamu dapatkan dengan menaruh dana di aktivitas tersebut? Simak selengkapnya di sini!</span></>,
  },
  {
    href: "/akademi/pelajari/leverage-101/istilah-dalam-kegiatan-leverage",
    image: "laajm2bi1j3d0ldwlct-LEVERAGE_ARTICLE-copy.webp",
    cardText: "Mengenal Istilah dalam Kegiatan Leverage",
    p: <span style={{ fontWeight: "400" }}>Sama seperti kegiatan investasi lainnya, leverage memiliki beberapa istilah khusus yang hanya terdapat di dalamnya. Lantas, seperti apa contoh dari istilah-istilah tersebut? Yuk, pelajari lebih jauh di sini!</span>,
  },
  {
    href: "/akademi/pelajari/leverage-101/menentukan-strategi-leverage",
    image: "laajn71rvti5vdstnzj-LEVERAGE_APA-ITU-LEVERAGE-copy.webp",
    cardText: "Menentukan Strategi Investasi Leverage",
    p: <span style={{ fontWeight: "400" }}>Potensi cuan yang ditawarkan kegiatan leverage memang menggiurkan. Kendati demikian, imbalan yang diterima dari aktivitas ini bakal lebih maksimal jika sang investor melancarkan strategi investasi yang jitu. Lantas, bagaimana caranya memasang strategi leverage yang tepat? Simak selengkapnya di artikel berikut!</span>,
  },
  {
    href: "/akademi/pelajari/leverage-101/risiko-leverage",
    image: "laajp12cjcg6dzvb01e-LEVERAGE_RESIKO.webp",
    cardText: "Apa Risiko Aktivitas Leverage dan Bagaimana Memitigasinya?",
    p: <span style={{ fontWeight: "400" }}>Meski punya manfaat bejibun, namun aktivitas leverage juga memiliki risiko yang pastinya perlu dimitigasi oleh investor. Lantas, apa saja risiko tersebut? Simak selengkapnya di artikel berikut!</span>,
  },
  {
    href: "/akademi/pelajari/leverage-101/cara-menggunakan-leverage-di-aplikasi-pluang",
    image: "lb4hytwpl2vyy33tsng-LEVERAGE-101_ARTICLE.webp",
    cardText: "Cara Menggunakan Leverage di Aplikasi Pluang",
    p: <span style={{ fontWeight: "400" }}>Setelah memahami konsep leverage, Sobat Cuan kini bisa langsung mempraktikannya di aplikasi Pluang! Lantas, seperti apa detail proses dan tahapan leverage di Pluang dari awal hingga akhir? Simak selengkapnya di sini!</span>,
  },
  {
    href: "/akademi/pelajari/leverage-101/strategi-memulai-leverage",
    image: "defaultImage2.webp",
    cardText: "Strategi Memulai Perjalanan Leverage",
    p: <span style={{ fontWeight: "400" }}>Kegiatan leverage adalah aktivitas yang menggiurkan bagi investor. Namun, cuan yang mereka dulang bisa kurang maksimal jika salah menentukan strategi investasi. Lantas, seperti apa strategi yang bisa kamu terapkan untuk leverage? Simak di sini!</span>,
  },
  {
    href: "/akademi/pelajari/leverage-101/apa-itu-day-trade-leverage",
    image: "lmykhdz8c0oopnxt0cn-Creative-Day-Trade-Leverage.webp",
    cardText: "Apa Itu Day Trade Leverage dan Bagaimana Cara Kerjanya?",
    p: "Dengan fitur Day Trade Leverage, daya beli saham AS dapat meningkat menjadi empat kali lipat lebih besar dari jumlah modal yang kamu miliki.",
  },
];

export function LeveragePage() {
  return (
    <div className={cn("body-container", leveragePageStyles.articleContainer)}>
      <div className={articleSliderSectionStyles.container}>
        <div className={articleSliderSectionStyles.titleSection}>
          <h2 className={cn(articleSliderSectionStyles.title, leveragePageStyles.titleSection)}>Pelajari lebih lanjut tentang Leverage</h2>
        </div>
        <div className={articleSliderSectionStyles.sliderSection}>
          <div className={articleSliderSectionStyles.sliderContainer}>
            <div className={cn(articleSliderSectionStyles.sliderWrapper, leveragePageStyles.sliderWrapper)}>
              <Carousel options={{ arrows: true, type: "loop", gap: "1rem", perPage: 2, drag: "free", focus: 0, breakpoints: {"900":{"perPage":1}} }}>
                {CARD_LINKS.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={articleSliderSectionStyles.cardLink} href={item.href}>
                      <div className={cn(articleSliderSectionStyles.card, leveragePageStyles.cardSection)}>
                        <div className={articleSliderSectionStyles.cardImage}>
                          <PageImage file={item.image} width={120} height={70} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                        </div>
                        <div className={cn("subtitle-1", articleSliderSectionStyles.cardTitle, leveragePageStyles.cardText)}>{item.cardText}</div>
                        <div className={cn(articleSliderSectionStyles.cardDescription, leveragePageStyles.cardText)}>
                          <p>{item.p}</p>
                        </div>
                        <div className={articleSliderSectionStyles.cardAction}>
                          <span className={cn(articleSliderSectionStyles.learnMoreText, leveragePageStyles.learnMore)}>Pelajari lebih lanjut</span>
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
