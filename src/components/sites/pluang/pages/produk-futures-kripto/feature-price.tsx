import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./feature-price.module.css";

const PRICE_TABLE_BOXS = [
  {
    href: "https://trade.pluang.com/trade/AAVEUSDT-PERP",
    image: "aave_v1.svg",
    alt: "AAVEUSDT-PERP",
    coinName: "AAVE",
    priceValue: "₮95,89",
    className: styles.priceUp,
    priceUp: "₮1,36",
    className2: styles.percentUp,
    percentUp: "(+1,44%)",
  },
  {
    href: "https://trade.pluang.com/trade/ADAUSDT-PERP",
    image: "ada_v1.svg",
    alt: "ADAUSDT-PERP",
    coinName: "Cardano",
    priceValue: "₮0,1287",
    className: styles.priceUp,
    priceUp: "₮0",
    className2: styles.percentUp,
    percentUp: "(+2,22%)",
  },
  {
    href: "https://trade.pluang.com/trade/APTUSDT-PERP",
    image: "apt_v1.svg",
    alt: "APTUSDT-PERP",
    coinName: "Aptos",
    priceValue: "₮0,3352",
    className: styles.priceUp,
    priceUp: "₮0",
    className2: styles.percentUp,
    percentUp: "(+0,99%)",
  },
  {
    href: "https://trade.pluang.com/trade/ARBUSDT-PERP",
    image: "arb_v1.svg",
    alt: "ARBUSDT-PERP",
    coinName: "Arbitrum",
    priceValue: "₮0,09678",
    className: styles.priceDown,
    priceUp: "₮0",
    className2: styles.percentDown,
    percentUp: "(-0,89%)",
  },
  {
    href: "https://trade.pluang.com/trade/ASTERUSDT-PERP",
    image: "aster_v1.svg",
    alt: "ASTERUSDT-PERP",
    coinName: "Aster",
    priceValue: "₮0,3988",
    className: styles.priceUp,
    priceUp: "₮0,01",
    className2: styles.percentUp,
    percentUp: "(+1,37%)",
  },
  {
    href: "https://trade.pluang.com/trade/ATOMUSDT-PERP",
    image: "atom_v1.svg",
    alt: "ATOMUSDT-PERP",
    coinName: "Cosmos",
    priceValue: "₮0,973",
    className: styles.priceUp,
    priceUp: "₮0,05",
    className2: styles.percentUp,
    percentUp: "(+5,18%)",
  },
  {
    href: "https://trade.pluang.com/trade/AVAXUSDT-PERP",
    image: "avax_v1.svg",
    alt: "AVAXUSDT-PERP",
    coinName: "Avalanche",
    priceValue: "₮5,588",
    className: styles.priceDown,
    priceUp: "₮0,03",
    className2: styles.percentDown,
    percentUp: "(-0,59%)",
  },
  {
    href: "https://trade.pluang.com/trade/BATUSDT-PERP",
    image: "bat_v1.svg",
    alt: "BATUSDT-PERP",
    coinName: "Basic Attention Token",
    priceValue: "₮0,06644",
    className: styles.priceUp,
    priceUp: "₮0",
    className2: styles.percentUp,
    percentUp: "(+3,07%)",
  },
  {
    href: "https://trade.pluang.com/trade/BCHUSDT-PERP",
    image: "bch_v1.svg",
    alt: "BCHUSDT-PERP",
    coinName: "Bitcoin Cash",
    priceValue: "₮187",
    className: styles.priceUp,
    priceUp: "₮2,03",
    className2: styles.percentUp,
    percentUp: "(+1,1%)",
  },
  {
    href: "https://trade.pluang.com/trade/BNBUSDT-PERP",
    image: "bnb_v1.svg",
    alt: "BNBUSDT-PERP",
    coinName: "Binance Coin",
    priceValue: "₮470,34",
    className: styles.priceUp,
    priceUp: "₮9,18",
    className2: styles.percentUp,
    percentUp: "(+1,99%)",
  },
];

export function FeaturePrice() {
  return (
    <div className={styles.itemWrapper}>
      <div className={styles.container}>
        <span className={styles.title}>Harga Crypto Futures</span>
        <div className={styles.priceTableContainer}>
          {PRICE_TABLE_BOXS.map((item, index) => (
            <div key={index} className={styles.priceTableBox}>
              <PageLink href={item.href} target="_blank">
                <div className={styles.priceBoxContent}>
                  <div className={styles.coinInfoWrapper}>
                    <div className={styles.coinInfo}>
                      <PageImage file={item.image} width={36} height={36} alt={item.alt} />
                      <div className={styles.textWrapper}>
                        <span className={styles.coinSymbol}>{item.alt}</span>
                        <span className={styles.coinName}>{item.coinName}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles.coinPriceInfo}>
                    <span className={styles.priceValue}>{item.priceValue}</span>
                    <div className={styles.priceChangeWrapper}>
                      <span className={cn(styles.previousPrice, styles.previousPriceTypography, item.className)}>{item.priceUp}</span>
                      <div className={styles.percentageWrapper}>
                        <span className={styles.percentageTypography}>
                          <span className={cn(styles.percentageValue, item.className2)}>{item.percentUp}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </PageLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
