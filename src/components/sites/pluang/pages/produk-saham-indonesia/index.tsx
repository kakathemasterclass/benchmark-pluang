import { PageShell } from "../../shared/page-shell";
import { BannerSection } from "./banner-section";
import { WhyInvestSection } from "./why-invest-section";
import { IndoStockTableSection } from "./indo-stock-table-section";
import { StartTradingSection } from "./start-trading-section";
import { ArticleSliderSection } from "./article-slider-section";
import { SafeAndSecure } from "./safe-and-secure";
import { FaqSection } from "./faq-section";
import { WebFooterBanner } from "./web-footer-banner";

const SEO = [
  {
    title: "Aplikasi Saham untuk Investasi Saham Indonesia",
    text: "Pluang adalah aplikasi saham untuk membeli dan menjual lebih dari 950 saham Indonesia yang tercatat di Bursa Efek Indonesia (IDX), termasuk BBCA dan BBRI. Investasi saham Indonesia bisa dilakukan dari aplikasi yang sama dengan Saham AS, crypto, emas, dan reksa dana.",
  },
  {
    title: "Beli Saham Indonesia dalam Beberapa Langkah",
    text: "Untuk beli saham, selesaikan verifikasi, aktifkan Rekening Dana Nasabah (RDN), lalu top up Saldo RDN. Setelah itu kamu bisa memilih saham di halaman Eksplor dan mulai trading saham langsung dari aplikasi.",
  },
  {
    title: "Aplikasi Trading Saham yang Berizin dan Diawasi OJK",
    text: "Transaksi Saham Indonesia di Pluang difasilitasi oleh PT Sarana Santosa Sejati yang bekerja sama dengan PT Pluang Maju Sekuritas, berizin dan diawasi oleh OJK, sehingga kamu bisa memantau portofolio dan bertransaksi saham dalam satu aplikasi.",
  },
];

export function ProdukSahamIndonesiaPage() {
  return (
    <PageShell theme="dark" seo={SEO}>
      <BannerSection />
      <WhyInvestSection />
      <IndoStockTableSection />
      <StartTradingSection />
      <ArticleSliderSection />
      <SafeAndSecure />
      <FaqSection />
      <WebFooterBanner />
    </PageShell>
  );
}
