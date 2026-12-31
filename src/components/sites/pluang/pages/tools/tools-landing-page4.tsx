import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./tools-landing-page.module.css";

const ROW_LINKS = [
  { href: "/tools/currency-converter/usd-idr", chip: "USD", rowName: "Dolar AS", rowRate: "18.418,00" },
  { href: "/tools/currency-converter/eur-idr", chip: "EUR", rowName: "Euro", rowRate: "19.497,48" },
  { href: "/tools/currency-converter/sgd-idr", chip: "SGD", rowName: "Dolar Singapura", rowRate: "14.136,37" },
];

const LOGO_LINKS = [
  { href: "/tools/crypto-converter/btc", label: "BTC", image: "btc_v1.svg" },
  { href: "/tools/crypto-converter/eth", label: "ETH", image: "eth_v1.svg" },
  { href: "/tools/crypto-converter/sol", label: "SOL", image: "sol_v1.svg" },
  { href: "/tools/crypto-converter/xrp", label: "XRP", image: "xrp_v1.svg" },
  { href: "/tools/crypto-converter/doge", label: "DOGE", image: "doge_v1.svg" },
  { href: "/tools/crypto-converter/bnb", label: "BNB", image: "bnb_v1.svg" },
];

const LINK_CHIPS = [
  { href: "/tools/crypto-converter/btc-usdt", linkChip: "BTC → USDT" },
  { href: "/tools/crypto-converter/eth-usdt", linkChip: "ETH → USDT" },
  { href: "/tools/crypto-converter/btc-usd", linkChip: "BTC → USD" },
  { href: "/tools/crypto-converter/sol-sgd", linkChip: "SOL → SGD" },
];

const LINK_CHIPS_2 = [
  { href: "/tools/kalkulator-emas-mayam", linkChip: "Mayam" },
  { href: "/tools/kalkulator-emas-suku", linkChip: "Suku" },
  { href: "/tools/kalkulator-emas-dinar", linkChip: "Dinar" },
  { href: "/tools/kalkulator-emas-ons", linkChip: "Ons" },
];

const CARDS = [
  {
    href: "/tools/kalkulator-zakat-emas",
    label: "Kalkulator Zakat Emas & Perak",
    image: "mt2fmfnvp0vduqhj5gj_Zakat-Calculator.webp",
    cardSub: "Hitung zakat emas dan perak berdasarkan nisab hari ini.",
    rowName: "Nisab Emas Hari Ini",
    rowRate: "Rp178.927.720",
  },
  {
    href: "/tools/simulasi-nabung-emas",
    label: "Simulasi Nabung Emas",
    image: "mt2fm2h76mu1agws7z6_Gold-Saving-Simulator.webp",
    cardSub: "Simulasikan hasil tabungan emas rutin berdasarkan harga historis.",
    rowName: "Nilai Hari Ini (Harga Buyback)",
    rowRate: "Rp2.105.032 / g",
  },
];

export function ToolsLandingPage4() {
  return (
    <div className={styles.cards}>
      <div className={styles.card}>
        <PageLink className={styles.cardMain} href="/tools/currency-converter" aria-label="Konverter Mata Uang">
          <div className={styles.cardTop}>
            <PageImage className={styles.cardIg} file="msr2f1g5pljmlpkigwm_currency-converter.webp" width={96} height={96} />
            <div className={styles.cardHead}>
              <h2 className={styles.cardH}>Konverter Mata Uang</h2>
              <p className={styles.cardSub}>Konversi berbagai mata uang dengan kurs pasar terkini, lengkap dengan grafik pergerakan dan tabel konversi.</p>
            </div>
          </div>
        </PageLink>
        <div className={styles.rows}>
          {ROW_LINKS.map((item, index) => (
            <PageLink key={index} className={cn(styles.row, styles.rowLink)} href={item.href}>
              <span className={styles.rowCodes}>
                <span className={styles.chip}>{item.chip}</span>
                <span className={styles.arrow}>→</span>
                <span className={styles.chip}>IDR</span>
              </span>
              <span className={styles.rowName}>{item.rowName}</span>
              <span className={styles.rowRate}>{item.rowRate}</span>
            </PageLink>
          ))}
        </div>
      </div>
      <div className={styles.card}>
        <PageLink className={styles.cardMain} href="/tools/crypto-converter" aria-label="Konverter Crypto">
          <div className={styles.cardTop}>
            <PageImage className={styles.cardIg} file="msr2euvybbss4fy8hp_crypto-converter.webp" width={96} height={96} />
            <div className={styles.cardHead}>
              <h2 className={styles.cardH}>Konverter Crypto</h2>
              <p className={styles.cardSub}>Konversi 600+ aset crypto ke 140+ mata uang atau ke sesama aset crypto, lengkap dengan grafik harga dan tabel konversi.</p>
            </div>
          </div>
        </PageLink>
        <div className={styles.logos}>
          {LOGO_LINKS.map((item, index) => (
            <PageLink key={index} className={styles.logoLink} href={item.href} aria-label={item.label}>
              <PageImage className={styles.logo} file={item.image} width={26} height={26} alt={item.label} />
            </PageLink>
          ))}
          <span className={styles.logosMore}>631+</span>
        </div>
        <div className={styles.links}>
          {LINK_CHIPS.map((item, index) => (
            <PageLink key={index} className={styles.linkChip} href={item.href}>{item.linkChip}</PageLink>
          ))}
        </div>
      </div>
      <div className={styles.card}>
        <PageLink className={styles.cardMain} href="/tools/kalkulator-emas" aria-label="Kalkulator Emas">
          <div className={styles.cardTop}>
            <PageImage className={styles.cardIg} file="mt2fl4c7ssrap4k1xa_Gold-Converter.webp" width={96} height={96} />
            <div className={styles.cardHead}>
              <h2 className={styles.cardH}>Kalkulator Emas</h2>
              <p className={styles.cardSub}>Konversi nilai emas ke Rupiah berdasarkan harga emas Pluang hari ini, dengan pilihan satuan gram, mayam, suku, dinar, dan ons.</p>
            </div>
          </div>
        </PageLink>
        <div className={styles.rows}>
          <div className={styles.row}>
            <span className={styles.rowName}>Harga Beli</span>
            <span className={styles.rowRate}>Rp2.195.340 / g</span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowName}>Harga Jual (Buyback)</span>
            <span className={styles.rowRate}>Rp2.105.032 / g</span>
          </div>
        </div>
        <div className={styles.links}>
          {LINK_CHIPS_2.map((item, index) => (
            <PageLink key={index} className={styles.linkChip} href={item.href}>{item.linkChip}</PageLink>
          ))}
        </div>
      </div>
      <div className={styles.card}>
        <PageLink className={styles.cardMain} href="/tools/kalkulator-perak" aria-label="Kalkulator Perak">
          <div className={styles.cardTop}>
            <PageImage className={styles.cardIg} file="mt2fm9ia49cykmamemh_Silver-Converter.webp" width={96} height={96} />
            <div className={styles.cardHead}>
              <h2 className={styles.cardH}>Kalkulator Perak</h2>
              <p className={styles.cardSub}>Konversi nilai perak ke Rupiah berdasarkan harga pasar saat ini, dengan pilihan satuan gram, dirham, dan troy ounce.</p>
            </div>
          </div>
        </PageLink>
        <div className={styles.links}>
          <PageLink className={styles.linkChip} href="/tools/kalkulator-perak-dirham">Dirham</PageLink>
          <PageLink className={styles.linkChip} href="/tools/kalkulator-perak-oz">Troy Ounce</PageLink>
        </div>
      </div>
      {CARDS.map((item, index) => (
        <div key={index} className={styles.card}>
          <PageLink className={styles.cardMain} href={item.href} aria-label={item.label}>
            <div className={styles.cardTop}>
              <PageImage className={styles.cardIg} file={item.image} width={96} height={96} />
              <div className={styles.cardHead}>
                <h2 className={styles.cardH}>{item.label}</h2>
                <p className={styles.cardSub}>{item.cardSub}</p>
              </div>
            </div>
          </PageLink>
          <div className={styles.rows}>
            <div className={styles.row}>
              <span className={styles.rowName}>{item.rowName}</span>
              <span className={styles.rowRate}>{item.rowRate}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
