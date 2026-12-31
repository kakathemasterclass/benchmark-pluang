import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { CommodityTradeCard } from "./commodity-trade-card";
import { SplitBannerCommodity } from "./split-banner-commodity";
import { CommodityTableSection } from "./commodity-table-section";
import { CommoditasSimulations } from "./commoditas-simulations";
import { CommoditasStartCard } from "./commoditas-start-card";
import { KomoditasPage } from "./komoditas-page";
import { SafeAndSecure } from "./safe-and-secure";
import { Faq } from "./faq";
import styles from "./komoditas-page.module.css";

const SEO = [
  {
    title: "Trading XAUUSD dan Komoditas di Pluang",
    text: "Trading komoditas di Pluang mencakup emas (XAUUSD), perak, dan minyak mentah. Kamu bisa membuka posisi long atau short, sehingga ada peluang saat harga naik maupun turun.",
  },
  {
    title: "Trading Emas dengan Leverage hingga 100x",
    text: "Trading emas XAUUSD tersedia dengan leverage hingga 100x, perak hingga 20x, dan minyak mentah hingga 50x. Leverage memperbesar potensi keuntungan sekaligus kerugian, jadi gunakan sesuai profil risikomu.",
  },
  {
    title: "Aplikasi Trading Emas yang Diawasi Bappebti",
    text: "Trading Komoditas di Pluang disediakan oleh PT PG Berjangka, pialang berjangka yang berizin dan diawasi oleh Bappebti. Seluruh transaksi dicatat oleh Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).",
  },
];

export function ProdukKomoditasPage() {
  return (
    <PageShell theme="dark" seo={SEO}>
      <div className={styles.komoditasContainer}>
        <HeroBanner />
        <CommodityTradeCard />
        <SplitBannerCommodity />
        <CommodityTableSection />
        <CommoditasSimulations />
        <CommoditasStartCard />
        <KomoditasPage />
        <SafeAndSecure />
        <Faq />
      </div>
    </PageShell>
  );
}
