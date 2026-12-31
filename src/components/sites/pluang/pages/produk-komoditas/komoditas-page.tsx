import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { LearnMoreTextIcon } from "../../shared/page-icons";
import komoditasPageStyles from "./komoditas-page.module.css";
import articleSliderSectionStyles from "../../shared/styles/article-slider-section.module.css";

const CARD_LINKS = [
  {
    href: "/akademi/pelajari/commodities-101/apa-itu-commodity-trading",
    image: "mvjeczjdmpps79l3od_apa-itu-commodity-trading.webp",
    cardTitle: "Apa itu Commodity Trading?",
    p: "Kenali Commodity Trading di Pluang: produk derivatif untuk memanfaatkan pergerakan harga emas, perak, dan minyak Brent, baik saat naik maupun turun.",
  },
  {
    href: "/akademi/pelajari/commodities-101/mengenal-xauusd-xagusd-ukousd",
    image: "mvjed3bf809nylafyr_mengenal-xauusd-xagusd-ukousd.webp",
    cardTitle: "Mengenal XAUUSD, XAGUSD & UKOUSD",
    p: "Kenali karakteristik XAUUSD (emas), XAGUSD (perak), dan UKOUSD (minyak Brent): ukuran kontrak, leverage, dan faktor yang memengaruhi tiap instrumen.",
  },
  {
    href: "/akademi/pelajari/commodities-101/terminologi-penting-commodity-trading",
    image: "mvjed4bzx31mwxyuh4r_terminologi-penting-commodity-trading.webp",
    cardTitle: "Terminologi Penting Commodity Trading",
    p: "Pahami istilah wajib sebelum trading komoditas, mulai dari lot, margin, spread, biaya, hingga PnL, lengkap dengan contoh perhitungannya.",
  },
  {
    href: "/akademi/pelajari/commodities-101/apa-itu-long-short-di-commodity-trading",
    image: "mvjed0pp0bnwwq8r1ips_apa-itu-long-short-di-commodity-trading.webp",
    cardTitle: "Apa itu Long & Short di Commodity Trading?",
    p: "Pelajari beda posisi Long dan Short di Commodity Trading, kapan masing-masing dipakai, dan bagaimana keuntungan serta kerugiannya dihitung.",
  },
  {
    href: "/akademi/pelajari/commodities-101/apa-itu-leverage-margin-di-commodity-trading",
    image: "mvjed04unqdpqlawfb_apa-itu-leverage-margin-di-commodity-trad.webp",
    cardTitle: "Apa itu Leverage & Margin di Commodity Trading?",
    p: "Pahami cara kerja leverage dan margin di Commodity Trading, cara menghitung margin yang dibutuhkan, serta risiko liquidation yang perlu diwaspadai.",
  },
  {
    href: "/akademi/pelajari/commodities-101/apa-itu-rolling-contract-biaya-swap",
    image: "mvjed18muc24gg1scu_apa-itu-rolling-contract-biaya-swap.webp",
    cardTitle: "Apa itu Rolling Contract & Biaya Swap?",
    p: "Kenali mekanisme rolling contract tanpa expiry di Commodity Trading dan cara kerja biaya swap saat posisi ditahan melewati rollover harian.",
  },
  {
    href: "/akademi/pelajari/commodities-101/faktor-yang-menggerakkan-harga-komoditas",
    image: "mvjed29mnrfoknqays_faktor-yang-menggerakkan-harga-komoditas.webp",
    cardTitle: "Faktor yang Menggerakkan Harga Komoditas",
    p: "Kenali faktor yang menggerakkan harga emas, perak, dan minyak Brent, dari suku bunga AS dan dolar hingga kebijakan OPEC+ dan permintaan industri.",
  },
  {
    href: "/akademi/pelajari/commodities-101/manajemen-risiko-dalam-commodity-trading",
    image: "mvjed2th30fv0krl9yx_manajemen-risiko-dalam-commodity-trading.webp",
    cardTitle: "Manajemen Risiko dalam Commodity Trading",
    p: "Pelajari cara melindungi modal saat trading komoditas berleverage: menentukan ukuran posisi, menjaga margin level, dan mengelola risiko dengan disiplin.",
  },
  {
    href: "/akademi/pelajari/commodities-101/skenario-commodity-trading",
    image: "mvjed3ui1edio2n63ji_skenario-commodity-trading.webp",
    cardTitle: "Skenario Commodity Trading",
    p: "Lihat simulasi perhitungan PnL Commodity Trading dari berbagai skenario nyata, termasuk posisi Long, Short, dan dampak leverage pada hasil akhirnya.",
  },
  {
    href: "/akademi/pelajari/commodities-101/cara-trading-komoditas-di-pluang",
    image: "mvjed1r47goejx6nelw_cara-trading-komoditas-di-pluang.webp",
    cardTitle: "Cara Trading Komoditas di Pluang",
    p: "Ikuti langkah praktis membuka posisi pertama Commodity Trading di Pluang, dari menyiapkan dana, memilih instrumen, hingga menutup posisi.",
  },
];

export function KomoditasPage() {
  return (
    <div className={cn("body-container", komoditasPageStyles.articleContainer)}>
      <div className={articleSliderSectionStyles.container}>
        <div className={articleSliderSectionStyles.titleSection}>
          <h2 className={articleSliderSectionStyles.title}>Pelajari lebih lanjut tentang Trading Komoditas</h2>
        </div>
        <div className={articleSliderSectionStyles.sliderSection}>
          <div className={articleSliderSectionStyles.sliderContainer}>
            <div className={articleSliderSectionStyles.sliderWrapper}>
              <Carousel options={{ arrows: true, type: "loop", gap: "1rem", perPage: 2, drag: "free", focus: 0, breakpoints: {"900":{"perPage":1}} }}>
                {CARD_LINKS.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={articleSliderSectionStyles.cardLink} href={item.href}>
                      <div className={cn(articleSliderSectionStyles.card, komoditasPageStyles.cardWrapper)}>
                        <div className={articleSliderSectionStyles.cardImage}>
                          <PageImage file={item.image} width={120} height={70} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                        </div>
                        <div className={cn("subtitle-1", articleSliderSectionStyles.cardTitle, komoditasPageStyles.cardTitle)}>{item.cardTitle}</div>
                        <div className={cn(articleSliderSectionStyles.cardDescription, komoditasPageStyles.cardTitle)}>
                          <p>{item.p}</p>
                        </div>
                        <div className={articleSliderSectionStyles.cardAction}>
                          <span className={articleSliderSectionStyles.learnMoreText}>Pelajari lebih lanjut</span>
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
