import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import landingStyles from "./landing.module.css";
import breadcrumbsBiayaStyles from "../../shared/styles/breadcrumbs-biaya.module.css";
import feesAssetCardsStyles from "./fees-asset-cards.module.css";

const CARDS = [
  {
    href: "/biaya/us-stocks",
    image: "usStockFeesIcon.webp",
    cardTitle: "Saham AS",
    cardDescription: "Biaya transaksi, pihak ketiga, dan leverage untuk saham AS.",
  },
  {
    href: "/biaya/tokenized-stocks",
    image: "tokenizedStockFees.webp",
    cardTitle: "Tokenized Stocks",
    cardDescription: "Biaya transaksi, biaya CFX, dan pajak untuk tokenized stocks.",
  },
  {
    href: "/biaya/options",
    image: "optionsFeesIcon.webp",
    cardTitle: "Options",
    cardDescription: "Biaya transaksi dan pihak ketiga untuk options trading.",
  },
  {
    href: "/biaya/crypto",
    image: "cryptoFeesIcon.webp",
    cardTitle: "Crypto",
    cardDescription: "Biaya transaksi dan pihak ketiga, serta limit untuk aset crypto.",
  },
  {
    href: "/biaya/crypto-futures",
    image: "cryptoFutureFee.webp",
    cardTitle: "Crypto Futures",
    cardDescription: "Biaya transaksi dan pihak ketiga, serta limit untuk crypto futures.",
  },
  {
    href: "/biaya/id-stocks",
    image: "idssFeesSafe.webp",
    cardTitle: "Saham ID",
    cardDescription: "Biaya transaksi dan pihak ketiga untuk saham Indonesia.",
  },
  {
    href: "/biaya/mutual-funds",
    image: "mFFeesIcon.webp",
    cardTitle: "Reksa Dana",
    cardDescription: "Biaya admin untuk pembelian reksa dana.",
  },
  { href: "/biaya/gold", image: "goldFeesIcon.webp", cardTitle: "Emas", cardDescription: "Biaya transaksi, pihak ketiga, dan cetak emas." },
  {
    href: "/biaya/commodities",
    image: "cciFeesIcon.webp",
    cardTitle: "Komoditas",
    cardDescription: "Biaya transaksi dan pihak ketiga untuk komoditas.",
  },
  {
    href: "/biaya/biaya-lainnya",
    image: "otherFeesIcon.webp",
    cardTitle: "Biaya Lainnya",
    cardDescription: "Biaya deposit, penarikan, dan layanan lainnya.",
  },
];

export function Landing() {
  return (
    <div className={landingStyles.landingBody}>
      <div className={landingStyles.landingContent}>
        <div className={cn(breadcrumbsBiayaStyles.breadcrumbContainer, breadcrumbsBiayaStyles.hidePadding)}>
          <span>
            <PageLink href="/">Home</PageLink>
            <span className={breadcrumbsBiayaStyles.separator}>/</span>
          </span>
          <span><span className={breadcrumbsBiayaStyles.currentPage}>Biaya</span></span>
        </div>
        <h2 className={landingStyles.cardsHeading}>Biaya berdasarkan Kelas Aset</h2>
        <nav aria-label="Biaya">
          <ul className={feesAssetCardsStyles.cardsGrid}>
            {CARDS.map((item, index) => (
              <li key={index}>
                <PageLink className={feesAssetCardsStyles.card} href={item.href}>
                  <PageImage className={feesAssetCardsStyles.cardIcon} file={item.image} width={48} height={48} />
                  <span className={feesAssetCardsStyles.cardTitle}>{item.cardTitle}</span>
                  <span className={feesAssetCardsStyles.cardDescription}>{item.cardDescription}</span>
                </PageLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
