import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhyInvestment } from "./why-investment";
import { MutualFundSection } from "./mutual-fund-section";
import { MutualFundTable } from "./mutual-fund-table";
import { ComparisonTable } from "./comparison-table";
import { TransparentPricing } from "./transparent-pricing";
import { MutualFundTestmonial } from "./mutual-fund-testmonial";
import { MutualFundFaqs } from "./mutual-fund-faqs";
import { SafeAndSecure } from "./safe-and-secure";
import { WebFooterBanner } from "./web-footer-banner";

const SEO = [
  {
    title: "Investasi Reksa Dana di Pluang",
    text: "Reksa dana (reksadana) adalah wadah investasi yang dananya dikelola oleh manajer investasi dan disimpan di bank kustodian. Di Pluang kamu bisa investasi reksa dana di 80+ produk terpilih langsung dari aplikasi.",
  },
  {
    title: "Reksa Dana Pasar Uang, Pendapatan Tetap, dan Saham",
    text: "Pilih jenis reksadana sesuai tujuanmu: reksa dana pasar uang, reksa dana pendapatan tetap, reksa dana campuran, hingga reksa dana saham. Kamu juga bisa membandingkan produk dan berpindah antarproduk dengan fitur switching.",
  },
  {
    title: "Aplikasi Reksadana yang Diawasi OJK",
    text: "Reksa Dana di Pluang difasilitasi oleh PT Sarana Santosa Sejati yang berizin dan diawasi OJK, dengan dana yang disimpan di bank kustodian. Pantau kinerja dan nilai investasi reksa danamu kapan saja lewat aplikasi.",
  },
];

export function ProdukPluangReksaDanaPage() {
  return (
    <PageShell theme="overlay" seo={SEO}>
      <HeroBanner />
      <WhyInvestment />
      <MutualFundSection />
      <MutualFundTable />
      <ComparisonTable />
      <TransparentPricing />
      <MutualFundTestmonial />
      <MutualFundFaqs />
      <SafeAndSecure />
      <WebFooterBanner />
    </PageShell>
  );
}
