import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./popular-pairs.module.css";

const CARD_LINKS = [
  { href: "/compare/btc-idr-vs-eth-idr", image: "btc_v1.svg", alt: "BTC", image2: "eth_v1.svg", alt2: "ETH", label: "BTC vs ETH" },
  { href: "/compare/eth-idr-vs-sol-idr", image: "eth_v1.svg", alt: "ETH", image2: "sol_v1.svg", alt2: "SOL", label: "ETH vs SOL" },
  { href: "/compare/bnb-idr-vs-sol-idr", image: "bnb_v1.svg", alt: "BNB", image2: "sol_v1.svg", alt2: "SOL", label: "BNB vs SOL" },
  { href: "/compare/nvda-vs-avgo", image: "nvda.svg", alt: "NVDA", image2: "avgo.svg", alt2: "AVGO", label: "NVDA vs AVGO" },
  { href: "/compare/nvda-vs-tsm", image: "nvda.svg", alt: "NVDA", image2: "tsm.svg", alt2: "TSM", label: "NVDA vs TSM" },
  { href: "/compare/aapl-vs-msft", image: "aapl.svg", alt: "AAPL", image2: "msft.svg", alt2: "MSFT", label: "AAPL vs MSFT" },
  { href: "/compare/bbca-idss-vs-bbri-idss", image: "bbca.svg", alt: "BBCA", image2: "bbri.svg", alt2: "BBRI", label: "BBCA vs BBRI" },
  { href: "/compare/bbri-idss-vs-bmri-idss", image: "bbri.svg", alt: "BBRI", image2: "bmri.svg", alt2: "BMRI", label: "BBRI vs BMRI" },
];

export function PopularPairs() {
  return (
    <section className={styles.popular}>
      <h2 className={styles.title}>Perbandingan populer</h2>
      <div className={styles.grid}>
        {CARD_LINKS.map((item, index) => (
          <PageLink key={index} className={styles.cardLink} href={item.href} target="_self">
            <span className={styles.card}>
              <span className={styles.pair}>
                <PageImage file={item.image} width={20} height={20} alt={item.alt} />
                <PageImage file={item.image2} width={20} height={20} alt={item.alt2} />
              </span>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.go} aria-hidden={true}>→</span>
            </span>
          </PageLink>
        ))}
      </div>
    </section>
  );
}
