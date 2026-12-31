import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhyInvestment } from "./why-investment";
import { GoldSection } from "./gold-section";
import { GoldSection2 } from "./gold-section2";
import { TransparentPricing } from "./transparent-pricing";
import { GoldProductPageDetail } from "./gold-product-page-detail";
import { GoldFaqs } from "./gold-faqs";
import { SafeAndSecure } from "./safe-and-secure";
import { WebFooterBanner } from "./web-footer-banner";

const SEO = [
  {
    title: "Investasi Emas Digital di Pluang",
    text: "Investasi emas di Pluang bisa dimulai dari Rp10.000 atau 0,01 gram. Kamu membeli emas digital dengan harga emas global langsung dari aplikasi, tanpa perlu menyimpan emas fisik sendiri.",
  },
  {
    title: "Beli Emas Online dan Nabung Emas Rutin",
    text: "Beli emas digital sekaligus atau nabung emas online sedikit demi sedikit dengan fitur investasi rutin otomatis. Tabungan emas digital kamu juga bisa dicetak menjadi emas fisik Antam mulai dari 1 gram, atau dimiliki lewat cicilan emas.",
  },
  {
    title: "Aplikasi Investasi Emas yang Berizin Bappebti",
    text: "Emas di Pluang difasilitasi oleh PT Pluang Emas Sejahtera yang berlisensi dan diawasi oleh Bappebti. Dengan satu aplikasi emas digital, kamu bisa membeli, menjual, dan menarik emas fisik kapan saja.",
  },
];

export function ProdukPluangEmasPage() {
  return (
    <PageShell theme="overlay" seo={SEO}>
      <HeroBanner />
      <WhyInvestment />
      <GoldSection />
      <GoldSection2 />
      <TransparentPricing />
      <GoldProductPageDetail />
      <GoldFaqs />
      <SafeAndSecure />
      <WebFooterBanner />
    </PageShell>
  );
}
