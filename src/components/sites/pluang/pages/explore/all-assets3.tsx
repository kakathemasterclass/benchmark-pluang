import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { TradeButton } from "../../shared/trade-button";
import { MarketSentiment } from "./market-sentiment";
import { ContentBlackIcon, Image2Icon, ImageIcon } from "./icons";
import allAssetsStyles from "./all-assets.module.css";
import assetsListCategoryStyles from "./assets-list-category.module.css";
import assetTableHeadStyles from "./asset-table-head.module.css";
import cryptoExploreAssetsStyles from "./crypto-explore-assets.module.css";
import sparklineStyles from "../../shared/styles/sparkline.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import assetBuyButtonStyles from "../../shared/styles/asset-buy-button.module.css";
import metalsExploreAssetStyles from "./metals-explore-asset.module.css";
import cryptoPerpAssetStyles from "./crypto-perp-asset.module.css";
import usStockExploreAssetsStyles from "./us-stock-explore-assets.module.css";
import usStocksOptionsStyles from "./us-stocks-options.module.css";
import idStocksExploreAssetStyles from "./id-stocks-explore-asset.module.css";
import mutualFundExploreAssetsStyles from "./mutual-fund-explore-assets.module.css";
import assetMarketsStyles from "./asset-markets.module.css";

const TABLE_HEADERS: { className?: string; colSpan?: number; tableHeader: ReactNode }[] = [
  { tableHeader: "Nama" },
  { className: cryptoExploreAssetsStyles.priceDesktopHeader, tableHeader: "Harga" },
  { className: cryptoExploreAssetsStyles.priceMobileHeader, colSpan: 2, tableHeader: "Harga" },
  { className: cryptoExploreAssetsStyles.changesCell, tableHeader: "Perubahan  (24 jam)" },
  { className: cryptoExploreAssetsStyles.marketCapCell, tableHeader: "Market Cap" },
  { className: cryptoExploreAssetsStyles.chartCell, tableHeader: "Grafik" },
  { className: cryptoExploreAssetsStyles.buyCell, tableHeader: null },
];

const TABLE_ROWS = [
  {
    id: "five_seconds:asset_price:crypto:BTC",
    href: "/asset/crypto/BTC/10000",
    image: "btc_v1.svg",
    alt: "Bitcoin",
    assetSymbol: "BTC",
    image2: "cryptocurrency-10000-1d.png",
    priceText: "Rp934.763.137",
    className: cryptoExploreAssetsStyles.green,
    span: "+3,03%",
    priceText2: "Rp18.988,3T",
    href2: "https://trade.pluang.com/trade/BTC-IDR",
  },
  {
    id: "five_seconds:asset_price:crypto:ETH",
    href: "/asset/crypto/ETH/10001",
    image: "eth_v1.svg",
    alt: "Ethereum",
    assetSymbol: <>ETH<span className={cryptoExploreAssetsStyles.apyTag}>2% APR</span></>,
    image2: "cryptocurrency-10001-1d.png",
    priceText: "Rp30.096.863",
    className: cryptoExploreAssetsStyles.green,
    span: "+2,74%",
    priceText2: "Rp3.721,1T",
    href2: "https://trade.pluang.com/trade/ETH-IDR",
  },
  {
    id: "five_seconds:asset_price:crypto:USDT",
    href: "/asset/crypto/USDT/10005",
    image: "usdt_v1.svg",
    alt: "Tether USDT",
    assetSymbol: "USDT",
    image2: "cryptocurrency-10005-1d.png",
    priceText: "Rp18.427",
    className: cryptoExploreAssetsStyles.red,
    span: "-0,12%",
    priceText2: "Rp3.132,8T",
    href2: "https://trade.pluang.com/trade/USDT-IDR",
  },
  {
    id: "five_seconds:asset_price:crypto:USDC",
    href: "/asset/crypto/USDC/10203",
    image: "usdc_v1.svg",
    alt: "USDC",
    assetSymbol: "USDC",
    image2: "cryptocurrency-10203-1d.png",
    priceText: "Rp18.445",
    className: cryptoExploreAssetsStyles.red,
    span: "-0,11%",
    priceText2: "Rp1.276,4T",
    href2: "https://trade.pluang.com/trade/USDC-IDR",
  },
  {
    id: "five_seconds:asset_price:crypto:BNB",
    href: "/asset/crypto/BNB/10002",
    image: "bnb_v1.svg",
    alt: "Binance Coin",
    assetSymbol: "BNB",
    image2: "cryptocurrency-10002-1d.png",
    priceText: "Rp8.663.743",
    className: cryptoExploreAssetsStyles.green,
    span: "+1,72%",
    priceText2: "Rp1.148,5T",
    href2: "https://trade.pluang.com/trade/BNB-IDR",
  },
];

const TABLE_HEADERS_2: { className?: string; colSpan?: number; tableHeader: ReactNode }[] = [
  { tableHeader: "Nama Kontrak" },
  { className: cryptoPerpAssetStyles.priceDesktopHeader, tableHeader: "Harga" },
  { className: cryptoPerpAssetStyles.priceMobileHeader, colSpan: 2, tableHeader: "Harga" },
  { className: cryptoPerpAssetStyles.changesCell, tableHeader: "Perubahan  (24 jam)" },
  { className: cryptoPerpAssetStyles.chartCell, tableHeader: "Grafik" },
  { className: cryptoPerpAssetStyles.buyCell, tableHeader: null },
];

const TABLE_ROWS_2 = [
  {
    id: "five_seconds:crypto-futures:price:BTCUSDT-PERP",
    href: "/asset/crypto-futures/BTCUSDT-PERP/10006",
    image: "btc_v1.svg",
    alt: "Bitcoin",
    symbolText: "BTCUSDT-PERP",
    image2: "crypto_futures-10006-1d.png",
    priceText: "₮50.750,5",
    className: cryptoPerpAssetStyles.green,
    span: "+3,21%",
    href2: "https://trade.pluang.com/trade/BTCUSDT-PERP",
  },
  {
    id: "five_seconds:crypto-futures:price:ETHUSDT-PERP",
    href: "/asset/crypto-futures/ETHUSDT-PERP/10008",
    image: "eth_v1.svg",
    alt: "Ethereum",
    symbolText: "ETHUSDT-PERP",
    image2: "crypto_futures-10008-1d.png",
    priceText: "₮1.631,13",
    className: cryptoPerpAssetStyles.green,
    span: "+2,75%",
    href2: "https://trade.pluang.com/trade/ETHUSDT-PERP",
  },
  {
    id: "five_seconds:crypto-futures:price:BNBUSDT-PERP",
    href: "/asset/crypto-futures/BNBUSDT-PERP/10015",
    image: "bnb_v1.svg",
    alt: "Binance Coin",
    symbolText: "BNBUSDT-PERP",
    image2: "crypto_futures-10015-1d.png",
    priceText: "₮470,34",
    className: cryptoPerpAssetStyles.green,
    span: "+1,99%",
    href2: "https://trade.pluang.com/trade/BNBUSDT-PERP",
  },
  {
    id: "five_seconds:crypto-futures:price:XRPUSDT-PERP",
    href: "/asset/crypto-futures/XRPUSDT-PERP/10013",
    image: "xrp_v1.svg",
    alt: "Ripple",
    symbolText: "XRPUSDT-PERP",
    image2: "crypto_futures-10013-1d.png",
    priceText: "₮0,7504",
    className: cryptoPerpAssetStyles.red,
    span: "-0,65%",
    href2: "https://trade.pluang.com/trade/XRPUSDT-PERP",
  },
  {
    id: "five_seconds:crypto-futures:price:SOLUSDT-PERP",
    href: "/asset/crypto-futures/SOLUSDT-PERP/10011",
    image: "sol_v1.svg",
    alt: "Solana",
    symbolText: "SOLUSDT-PERP",
    image2: "crypto_futures-10011-1d.png",
    priceText: "₮61,43",
    className: cryptoPerpAssetStyles.green,
    span: "+1,86%",
    href2: "https://trade.pluang.com/trade/SOLUSDT-PERP",
  },
];

const TABLE_HEADERS_3: { className?: string; colSpan?: number; tableHeader: ReactNode }[] = [
  { tableHeader: "Nama" },
  { className: usStockExploreAssetsStyles.priceDesktopHeader, tableHeader: "Harga" },
  { className: usStockExploreAssetsStyles.priceMobileHeader, colSpan: 2, tableHeader: "Harga" },
  { className: usStockExploreAssetsStyles.changesCell, tableHeader: "Perubahan  (24 jam)" },
  { className: usStockExploreAssetsStyles.marketCapCell, tableHeader: "Market Cap" },
  { className: usStockExploreAssetsStyles.chartCell, tableHeader: "Grafik" },
  { className: usStockExploreAssetsStyles.buyCell, tableHeader: null },
];

const TABLE_ROWS_3 = [
  {
    id: "five_seconds:us_stock:trade_price:10003",
    href: "/asset/usstock/AAPL/10003",
    image: "aapl.svg",
    alt: "Apple Inc",
    assetSymbol: "AAPL",
    image2: "globalStock-10003-1d.png",
    id2: "five_seconds:us_stock:trade_price:10003_price_desktop",
    priceText: "$338,57",
    span: "-0,41%",
    marketCapText: "$4,9T",
    href2: "https://trade.pluang.com/trade/AAPL",
  },
  {
    id: "five_seconds:us_stock:trade_price:10006",
    href: "/asset/usstock/GOOG/10006",
    image: "goog.svg",
    alt: "Google Inc",
    assetSymbol: "GOOG",
    image2: "globalStock-10006-1d.png",
    id2: "five_seconds:us_stock:trade_price:10006_price_desktop",
    priceText: "$277,19",
    span: "-0,43%",
    marketCapText: "$3,4T",
    href2: "https://trade.pluang.com/trade/GOOG",
  },
  {
    id: "five_seconds:us_stock:trade_price:10787",
    href: "/asset/usstock/GOOGL/10787",
    image: "googl.svg",
    alt: "Alphabet Inc Class A",
    assetSymbol: "GOOGL",
    image2: "globalStock-10787-1d.png",
    id2: "five_seconds:us_stock:trade_price:10787_price_desktop",
    priceText: "$280,88",
    span: "-0,41%",
    marketCapText: "$3,4T",
    href2: "https://trade.pluang.com/trade/GOOGL",
  },
  {
    id: "five_seconds:us_stock:trade_price:10004",
    href: "/asset/usstock/MSFT/10004",
    image: "msft.svg",
    alt: "Microsoft",
    assetSymbol: "MSFT",
    image2: "globalStock-10004-1d.png",
    id2: "five_seconds:us_stock:trade_price:10004_price_desktop",
    priceText: "$459,90",
    span: "-0,49%",
    marketCapText: "$3,4T",
    href2: "https://trade.pluang.com/trade/MSFT",
  },
  {
    id: "five_seconds:us_stock:trade_price:10058",
    href: "/asset/usstock/NVDA/10058",
    image: "nvda.svg",
    alt: "Nvidia Corp",
    assetSymbol: "NVDA",
    image2: "globalStock-10058-1d.png",
    id2: "five_seconds:us_stock:trade_price:10058_price_desktop",
    priceText: "$136,34",
    span: "-0,17%",
    marketCapText: "$3,3T",
    href2: "https://trade.pluang.com/trade/NVDA",
  },
];

const TABLE_DATAS = [
  {
    image: "googl.svg",
    symbol: "GOOGL $315 Call 19 Feb 27",
    tableDataPrice: "$5,69",
    tableDataPrice2: "66,39rb",
    href: "https://trade.pluang.com?ticker=GOOGL&contractId=1779255",
  },
  {
    image: "googl.svg",
    symbol: "GOOGL $300 Call 15 Jan 27",
    tableDataPrice: "$1,65",
    tableDataPrice2: "61,41rb",
    href: "https://trade.pluang.com?ticker=GOOGL&contractId=1262286",
  },
  {
    image: "pltr.svg",
    symbol: "PLTR $215 Call 31 Dec 26",
    tableDataPrice: "$0,83",
    tableDataPrice2: "49,82rb",
    href: "https://trade.pluang.com?ticker=PLTR&contractId=2373867",
  },
  {
    image: "nvda.svg",
    symbol: "NVDA $138 Call 31 Dec 26",
    tableDataPrice: "$0,27",
    tableDataPrice2: "48,91rb",
    href: "https://trade.pluang.com?ticker=NVDA&contractId=2407266",
  },
  {
    image: "nvda.svg",
    symbol: "NVDA $137 Call 31 Dec 26",
    tableDataPrice: "$0,55",
    tableDataPrice2: "40,06rb",
    href: "https://trade.pluang.com?ticker=NVDA&contractId=2407324",
  },
];

const TABLE_HEADERS_4: { className?: string; colSpan?: number; tableHeader: ReactNode }[] = [
  { tableHeader: "Nama" },
  { className: usStockExploreAssetsStyles.priceDesktopHeader, tableHeader: "Harga" },
  { className: usStockExploreAssetsStyles.priceMobileHeader, colSpan: 2, tableHeader: "Harga" },
  { className: usStockExploreAssetsStyles.changesCell, tableHeader: "Perubahan  (24 jam)" },
  { className: usStockExploreAssetsStyles.marketCapCell, tableHeader: "Market Cap" },
  { className: usStockExploreAssetsStyles.chartCell, tableHeader: "Grafik" },
  { className: usStockExploreAssetsStyles.buyCell, tableHeader: null },
];

const TABLE_ROWS_4 = [
  {
    id: "five_seconds:us_stock:trade_price:11074",
    href: "/asset/usstock/VOO/11074",
    image: "voo.svg",
    alt: "Vanguard S&P 500 ETF",
    assetSymbol: "VOO",
    image2: "globalStock-11074-1d.png",
    id2: "five_seconds:us_stock:trade_price:11074_price_desktop",
    priceText: "$668,39",
    span: "-0,38%",
    marketCapText: "$1,1T",
    href2: "https://trade.pluang.com/trade/VOO",
  },
  {
    id: "five_seconds:us_stock:trade_price:11098",
    href: "/asset/usstock/IVV/11098",
    image: "ivv.svg",
    alt: "iShares Core S&P 500 ETF",
    assetSymbol: "IVV",
    image2: "globalStock-11098-1d.png",
    id2: "five_seconds:us_stock:trade_price:11098_price_desktop",
    priceText: "$730,12",
    span: "-0,31%",
    marketCapText: "$865,1M",
    href2: "https://trade.pluang.com/trade/IVV",
  },
  {
    id: "five_seconds:us_stock:trade_price:10738",
    href: "/asset/usstock/QQQ/10738",
    image: "qqq.svg",
    alt: "Nasdaq100 ETF",
    assetSymbol: "QQQ",
    image2: "globalStock-10738-1d.png",
    id2: "five_seconds:us_stock:trade_price:10738_price_desktop",
    priceText: "$666,89",
    span: "-0,40%",
    marketCapText: "$472,2M",
    href2: "https://trade.pluang.com/trade/QQQ",
  },
  {
    id: "five_seconds:us_stock:trade_price:10772",
    href: "/asset/usstock/VEA/10772",
    image: "vea.svg",
    alt: "Vanguard Tax Managed Fund FTSE Developed Markets ETF",
    assetSymbol: "VEA",
    image2: "globalStock-10772-1d.png",
    id2: "five_seconds:us_stock:trade_price:10772_price_desktop",
    priceText: "$65,51",
    span: "-0,17%",
    marketCapText: "$223,5M",
    href2: "https://trade.pluang.com/trade/VEA",
  },
  {
    id: "five_seconds:us_stock:trade_price:11171",
    href: "/asset/usstock/VUG/11171",
    image: "vug.svg",
    alt: "Vanguard Growth Index Fund ETF",
    assetSymbol: "VUG",
    image2: "globalStock-11171-1d.png",
    id2: "five_seconds:us_stock:trade_price:11171_price_desktop",
    priceText: "$81,76",
    span: "-0,45%",
    marketCapText: "$215,1M",
    href2: "https://trade.pluang.com/trade/VUG",
  },
];

const TABLE_ROW_HOVERS = [
  {
    href: "/asset/indo-stock/BBCA",
    image: "bbca.svg",
    alt: "Bank Central Asia Tbk",
    assetSymbol: "BBCA",
    image2: "indo_stock-10020-1d.png",
    assetPrice: "Rp6.050",
    assetPricePercentage: "+1,26%",
    href2: "https://trade.pluang.com/trade/BBCA-IDSS",
  },
  {
    href: "/asset/indo-stock/BBRI",
    image: "bbri.svg",
    alt: "Bank Rakyat Indonesia Persero Tbk",
    assetSymbol: "BBRI",
    image2: "indo_stock-10718-1d.png",
    assetPrice: "Rp3.060",
    assetPricePercentage: "+0,66%",
    href2: "https://trade.pluang.com/trade/BBRI-IDSS",
  },
  {
    href: "/asset/indo-stock/BMRI",
    image: "bmri.svg",
    alt: "Bank Mandiri Persero Tbk",
    assetSymbol: "BMRI",
    image2: "indo_stock-10610-1d.png",
    assetPrice: "Rp4.040",
    assetPricePercentage: "+1,00%",
    href2: "https://trade.pluang.com/trade/BMRI-IDSS",
  },
  {
    href: "/asset/indo-stock/BREN",
    image: "bren.svg",
    alt: "Barito Renewables Energy Tbk",
    assetSymbol: "BREN",
    image2: "indo_stock-10695-1d.png",
    assetPrice: "Rp2.960",
    assetPricePercentage: "+3,14%",
    href2: "https://trade.pluang.com/trade/BREN-IDSS",
  },
  {
    href: "/asset/indo-stock/BYAN",
    image: "byan.svg",
    alt: "Bayan Resources Tbk.",
    assetSymbol: "BYAN",
    image2: "indo_stock-10048-1d.png",
    assetPrice: "Rp8.100",
    assetPricePercentage: "+0,93%",
    href2: "https://trade.pluang.com/trade/BYAN-IDSS",
  },
];

const TABLE_ROWS_5 = [
  { image: "batavia.svg", alt: "Batavia Dana Kas Maxima", priceText: "Rp1.950,30", oneYearReturnText: "+0,40%", aumText: "14,5119T" },
  { image: "bahana.svg", alt: "Bahana Dana Likuid Kelas G", priceText: "Rp2.036,17", oneYearReturnText: "+0,38%", aumText: "4,1426T" },
  { image: "bni.svg", alt: "BNI-AM Dana Lancar Syariah", priceText: "Rp1.927,06", oneYearReturnText: "+0,22%", aumText: "83,7447M" },
  { image: "uobam.svg", alt: "UOBAM Dana Rupiah", priceText: "Rp1.255,86", oneYearReturnText: "+0,37%", aumText: "107,3286M" },
  {
    image: "sucor.svg",
    alt: "Sucorinvest Sharia Money Market Fund",
    priceText: "Rp1.513,95",
    oneYearReturnText: "+0,24%",
    aumText: "6,53T",
  },
];

const TABLE_HEADERS_5: { className?: string; tableHeader: ReactNode }[] = [
  { tableHeader: "Nama" },
  {
    className: cn(metalsExploreAssetStyles.priceCell, metalsExploreAssetStyles.priceCellDesktopOnly),
    tableHeader: "Harga",
  },
  { className: metalsExploreAssetStyles.changesCell, tableHeader: "Perubahan  (24 jam)" },
  { className: metalsExploreAssetStyles.buyCell, tableHeader: null },
];

const TABLE_ROWS_6 = [
  {
    href: "/asset/crypto/PAXG/10459",
    image: "paxg_v1.svg",
    alt: "PAX Gold",
    assetSymbol: "PAXG",
    priceCellDesktopOnly: "Rp65.646.740",
    span: "+0,47%",
    href2: "https://trade.pluang.com/trade/PAXG-IDR",
  },
  {
    href: "/asset/crypto/XAUT/10524",
    image: "xaut_v1.svg",
    alt: "Tether Gold",
    assetSymbol: "XAUT",
    priceCellDesktopOnly: "Rp66.561.218",
    span: "+0,78%",
    href2: "https://trade.pluang.com/trade/XAUT-IDR",
  },
  {
    href: "/asset/gold",
    image: "xaut_v1.svg",
    alt: "Tether Gold",
    assetSymbol: "XAUT",
    priceCellDesktopOnly: "₮3.569,47",
    span: "+0,53%",
    href2: "https://trade.pluang.com/trade/XAUTUSDT-PERP",
  },
];

const TABLE_HEADERS_6: { className?: string; tableHeader: ReactNode }[] = [
  { tableHeader: "Nama" },
  {
    className: cn(metalsExploreAssetStyles.priceCell, metalsExploreAssetStyles.priceCellDesktopOnly),
    tableHeader: "Harga",
  },
  { className: metalsExploreAssetStyles.changesCell, tableHeader: "Perubahan  (24 jam)" },
  { className: metalsExploreAssetStyles.buyCell, tableHeader: null },
];

const MARKET_CONTAINERS = [
  {
    contentBlack: "Crypto",
    sentiment: "greed" as const,
    assetContainers: [
      {
        href: "/asset/crypto/BTC/10000",
        contentBlack: "BTC/IDR",
        image: "cryptocurrency-10000-1d.png",
        color: "rgb(31, 198, 42)",
        div: "Rp934,76jt",
        div2: "+3,03%",
      },
      {
        href: "/asset/crypto/ETH/10001",
        contentBlack: "ETH/IDR",
        image: "cryptocurrency-10001-1d.png",
        color: "rgb(31, 198, 42)",
        div: "Rp30,1jt",
        div2: "+2,74%",
      },
      {
        href: "/asset/crypto/USDT/10005",
        contentBlack: "USDT/IDR",
        image: "cryptocurrency-10005-1d.png",
        color: "rgb(255, 80, 75)",
        div: "Rp18,43rb",
        div2: "-0,12%",
      },
      {
        href: "/asset/crypto/SOL/10032",
        contentBlack: "SOL/IDR",
        image: "cryptocurrency-10032-1d.png",
        color: "rgb(31, 198, 42)",
        div: "Rp1,13jt",
        div2: "+1,50%",
      },
    ],
  },
  {
    contentBlack: "Pasar AS",
    sentiment: "neutral" as const,
    assetContainers: [
      {
        href: "/asset/usstock/SPY/10751",
        contentBlack: "S&P 500",
        image: "globalStock-10751-1d-extended.png",
        color: "rgb(255, 80, 75)",
        div: "7.287,21",
        div2: "-0,60%",
      },
      {
        href: "/asset/usstock/QQQ/10738",
        contentBlack: "NASDAQ",
        image: "globalStock-10738-1d-extended.png",
        color: "rgb(255, 80, 75)",
        div: "27.360,95",
        div2: "-0,70%",
      },
      {
        href: "/asset/usstock/DIA/10752",
        contentBlack: "DJIA",
        image: "globalStock-10752-1d-extended.png",
        color: "rgb(255, 80, 75)",
        div: "49.637,55",
        div2: "-0,65%",
      },
      {
        href: "/asset/usstock/IWM/10760",
        contentBlack: "IWM",
        image: "globalStock-10760-1d-extended.png",
        color: "rgb(255, 80, 75)",
        div: "2.619,52",
        div2: "-0,97%",
      },
    ],
  },
];

const MARKET_CONTAINERS_2 = [
  {
    contentBlack: "Pasar ID",
    assetContainers: [
      { contentBlack: "IHSG", color: "rgb(31, 198, 42)", div: "5.151,49", div2: "+0,60%" },
      { contentBlack: "IDX 30", color: "rgb(31, 198, 42)", div: "308,11", div2: "+0,47%" },
    ],
    commoditiesInfo: null,
  },
  {
    contentBlack: "Komoditas",
    assetContainers: [
      { contentBlack: "Gold*", color: "rgb(31, 198, 42)", div: "$3.580,30", div2: "+1,22%" },
      { contentBlack: "Silver*", color: "rgb(31, 198, 42)", div: "$41,82", div2: "+2,87%" },
      { contentBlack: "Copper", color: "rgb(31, 198, 42)", div: "$6,34", div2: "+15,19%" },
      { contentBlack: "Crude Oil", color: "rgb(31, 198, 42)", div: "$79,29", div2: "+2,40%" },
    ],
    commoditiesInfo: "*Harga Gold dan Silver adalah harga futures. ",
  },
  {
    contentBlack: "Pasar Global",
    assetContainers: [
      { contentBlack: "ASX 200", color: "rgb(255, 80, 75)", div: "8.994,50", div2: "-0,90%" },
      { contentBlack: "SSE", color: "rgb(31, 198, 42)", div: "3.610,97", div2: "+0,76%" },
      { contentBlack: "HSI", color: "rgb(255, 80, 75)", div: "22.708,00", div2: "-0,07%" },
      { contentBlack: "STI", color: "rgb(255, 80, 75)", div: "4.840,94", div2: "-0,35%" },
      { contentBlack: "Nikkei 225", color: "rgb(31, 198, 42)", div: "61.060,46", div2: "+0,50%" },
      { contentBlack: "DAX 30", color: "rgb(31, 198, 42)", div: "26.585,06", div2: "+0,35%" },
      { contentBlack: "FTSE 100", color: "rgb(31, 198, 42)", div: "10.954,22", div2: "+0,05%" },
      { contentBlack: "CAC 40", color: "rgb(255, 80, 75)", div: "8.377,92", div2: "-0,32%" },
    ],
    commoditiesInfo: null,
  },
  {
    contentBlack: "Kurs",
    assetContainers: [
      { contentBlack: "USD/IDR", color: "rgb(255, 80, 75)", div: "Rp18.481", div2: "-0,08%" },
      { contentBlack: "EUR/IDR", color: "rgb(255, 80, 75)", div: "Rp19.542", div2: "-0,22%" },
      { contentBlack: "GBP/IDR", color: "rgb(255, 80, 75)", div: "Rp23.464,22", div2: "-0,04%" },
      { contentBlack: "JPY/IDR", color: "rgb(255, 80, 75)", div: "Rp113,58", div2: "-0,04%" },
      { contentBlack: "CNY/IDR", color: "rgb(255, 80, 75)", div: "Rp2.778,55", div2: "-0,81%" },
    ],
    commoditiesInfo: null,
  },
  {
    contentBlack: "Obligasi",
    assetContainers: [
      { contentBlack: "US 2 Yr", color: "rgb(0, 0, 0)", div: "+4,83%", div2: "-0,41%" },
      { contentBlack: "US 10 Yr", color: "rgb(0, 0, 0)", div: "+5,06%", div2: "-0,20%" },
    ],
    commoditiesInfo: null,
  },
];

export function AllAssets3() {
  return (
    <div className={allAssetsStyles.assetContainer}>
      <div className={allAssetsStyles.assetContainerLeft}>
        <div className={allAssetsStyles.internalContainer}>
          <div className={assetsListCategoryStyles.assetsListCategory}>
            <div className={assetTableHeadStyles.container}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar Aset Kripto dengan Harga, Tren Pasar dan Insight Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/crypto/spot">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Pantau harga kripto (crypto) hari ini secara real-time dengan grafik dan tren pasar. Bandingkan daftar koin populer, lihat pergerakan harian, dan ambil keputusan trading yang tepat.</p>
              <div className={assetTableHeadStyles.imageContainer} />
            </div>
            <div className={cryptoExploreAssetsStyles.container}>
              <div className={cryptoExploreAssetsStyles.tableContainer}>
                <table className={cryptoExploreAssetsStyles.table} aria-label="all crypto assets">
                  <thead>
                    <tr>
                      {TABLE_HEADERS.map((item, index) => (
                        <th key={index} className={cn(cryptoExploreAssetsStyles.tableHeader, item.className)} colSpan={item.colSpan}>{item.tableHeader}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={cryptoExploreAssetsStyles.tableBody}>
                    {TABLE_ROWS.map((item, index) => (
                      <tr key={index} className={cryptoExploreAssetsStyles.tableRow} id={item.id}>
                        <td className={cryptoExploreAssetsStyles.nameCell}>
                          <PageLink href={item.href}>
                            <div className={cryptoExploreAssetsStyles.assetInfo}>
                              <div>
                                <PageImage className={cryptoExploreAssetsStyles.avatar} file={item.image} alt={item.alt} fit="none" />
                              </div>
                              <div className={cryptoExploreAssetsStyles.assetDetails}>
                                <span className={cryptoExploreAssetsStyles.assetSymbol}>{item.assetSymbol}</span>
                                <span className={cryptoExploreAssetsStyles.assetName}>{item.alt}</span>
                              </div>
                            </div>
                          </PageLink>
                        </td>
                        <td className={cryptoExploreAssetsStyles.sparklineMobile}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={cn(cryptoExploreAssetsStyles.priceCell, cryptoExploreAssetsStyles.priceCellDesktopOnly)}>
                          <span className={cryptoExploreAssetsStyles.priceText}>{item.priceText}</span>
                        </td>
                        <td className={cryptoExploreAssetsStyles.priceCell}>
                          <div className={cryptoExploreAssetsStyles.priceMobileWrapper}><span>{item.priceText}</span></div>
                          <div className={cn(cryptoExploreAssetsStyles.percentageContent, item.className)}><span id="rawPercentageChange">{item.span}</span></div>
                        </td>
                        <td className={cn(cryptoExploreAssetsStyles.marketCapCell, cryptoExploreAssetsStyles.marketCapMobile)}>
                          <div className={cryptoExploreAssetsStyles.marketCapWrapper}>
                            <span className={cryptoExploreAssetsStyles.priceText}>{item.priceText2}</span>
                          </div>
                        </td>
                        <td className={cryptoExploreAssetsStyles.chartCell}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={cryptoExploreAssetsStyles.buyCell}>
                          <PageLink href={item.href2}>
                            <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                          </PageLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar Aset Kripto Futures dengan Harga, Tren Pasar dan Insight Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/crypto/futures">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Lihat harga futures crypto, funding rate, dan tren pasar secara real-time. Pantau volatilitas, analisis grafik, dan ambil keputusan trading dengan lebih percaya diri.</p>
              <div className={assetTableHeadStyles.imageContainer} />
            </div>
            <div className={cryptoPerpAssetStyles.container}>
              <div className={cryptoPerpAssetStyles.tableContainer}>
                <table className={cryptoPerpAssetStyles.table} aria-label="all crypto assets">
                  <thead>
                    <tr>
                      {TABLE_HEADERS_2.map((item, index) => (
                        <th key={index} className={cn(cryptoPerpAssetStyles.tableHeader, item.className)} colSpan={item.colSpan}>{item.tableHeader}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={cryptoPerpAssetStyles.tableBody}>
                    {TABLE_ROWS_2.map((item, index) => (
                      <tr key={index} className={cryptoPerpAssetStyles.tableRow} id={item.id}>
                        <td className={cryptoPerpAssetStyles.nameCell}>
                          <PageLink href={item.href}>
                            <div className={cryptoPerpAssetStyles.symbolContainer}>
                              <PageImage className={cryptoPerpAssetStyles.avatar} file={item.image} alt={item.alt} fit="none" />
                              <div className={cryptoPerpAssetStyles.symbolDetails}>
                                <span className={cryptoPerpAssetStyles.symbolText}>{item.symbolText}</span>
                                <div className={cryptoPerpAssetStyles.symbolNameContainer}>
                                  <span className={cryptoPerpAssetStyles.symbolName}>{item.alt}</span>
                                  <span className={cryptoPerpAssetStyles.perpTag}>Perp</span>
                                </div>
                              </div>
                            </div>
                          </PageLink>
                        </td>
                        <td className={cryptoPerpAssetStyles.sparklineMobile}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={cn(cryptoPerpAssetStyles.priceCell, cryptoPerpAssetStyles.priceCellDesktopOnly)}>
                          <span className={cryptoPerpAssetStyles.priceText}>{item.priceText}</span>
                        </td>
                        <td className={cryptoPerpAssetStyles.priceCell}>
                          <div className={cryptoPerpAssetStyles.priceMobileWrapper}><span>{item.priceText}</span></div>
                          <div className={cn(cryptoPerpAssetStyles.percentageContent, item.className)}><span id="rawPercentageChange">{item.span}</span></div>
                        </td>
                        <td className={cryptoPerpAssetStyles.chartCell}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={cryptoPerpAssetStyles.buyCell}>
                          <PageLink href={item.href2}>
                            <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                          </PageLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar Saham AS (US Stocks) & Amerika Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/us-market/stocks">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Lihat daftar saham Amerika hari ini: harga real-time, top mover, dan Magnificent 7. Bandingkan tren perusahaan besar AS untuk investasi lebih cerdas di Pluang.</p>
              <div className={assetTableHeadStyles.imageContainer}>
                <PageImage file="powerdByPgBejranka.webp" width={65} height={13} alt="symbol" />
              </div>
            </div>
            <div className={usStockExploreAssetsStyles.container}>
              <div className={usStockExploreAssetsStyles.tableContainer}>
                <table className={usStockExploreAssetsStyles.table} aria-label="all crypto assets">
                  <thead>
                    <tr>
                      {TABLE_HEADERS_3.map((item, index) => (
                        <th key={index} className={cn(usStockExploreAssetsStyles.tableHeader, item.className)} colSpan={item.colSpan}>{item.tableHeader}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={usStockExploreAssetsStyles.tableBody}>
                    {TABLE_ROWS_3.map((item, index) => (
                      <tr key={index} className={usStockExploreAssetsStyles.tableRow} style={{ cursor: "pointer" }} id={item.id}>
                        <td className={usStockExploreAssetsStyles.nameCell}>
                          <PageLink href={item.href}>
                            <div className={usStockExploreAssetsStyles.assetInfo}>
                              <PageImage className={usStockExploreAssetsStyles.avatar} file={item.image} alt={item.alt} fit="none" />
                              <div className={usStockExploreAssetsStyles.assetDetails}>
                                <span className={usStockExploreAssetsStyles.assetSymbol}>{item.assetSymbol}</span>
                                <span className={usStockExploreAssetsStyles.assetName}>{item.alt}</span>
                              </div>
                            </div>
                          </PageLink>
                        </td>
                        <td className={usStockExploreAssetsStyles.sparklineMobile}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={cn(usStockExploreAssetsStyles.priceCell, usStockExploreAssetsStyles.priceCellDesktopOnly)} id={item.id2}>
                          <span className={usStockExploreAssetsStyles.priceText}>{item.priceText}</span>
                        </td>
                        <td className={usStockExploreAssetsStyles.priceCell}>
                          <div className={usStockExploreAssetsStyles.priceMobileWrapper}><span>{item.priceText}</span></div>
                          <div className={cn(usStockExploreAssetsStyles.percentageContent, usStockExploreAssetsStyles.red)}><span>{item.span}</span></div>
                        </td>
                        <td className={cn(usStockExploreAssetsStyles.marketCapCell, usStockExploreAssetsStyles.marketCapMobile)}>
                          <div className={usStockExploreAssetsStyles.marketCapWrapper}>
                            <span className={usStockExploreAssetsStyles.marketCapText}>{item.marketCapText}</span>
                          </div>
                        </td>
                        <td className={usStockExploreAssetsStyles.chartCell}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={usStockExploreAssetsStyles.buyCell}>
                          <PageLink href={item.href2}>
                            <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                          </PageLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar Opsi AS dengan Harga, Rantai, Greeks dan Tren Pasar Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/us-market/options">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>{"Lihat chain opsi AS, harga, Greeks, dan data volatilitas. Analisis call & put, pantau pergerakan pasar, dan dukung strategi trading Anda dengan insight lengkap."}</p>
              <div className={assetTableHeadStyles.imageContainer}>
                <PageImage file="powerdByPgBejranka.webp" width={65} height={13} alt="symbol" />
              </div>
            </div>
            <div className={usStocksOptionsStyles.contractsList}>
              <table className={usStocksOptionsStyles.tableContainer}>
                <thead>
                  <tr className={usStocksOptionsStyles.tableHeader}>
                    <th>Nama Kontrak</th>
                    <th className={usStocksOptionsStyles.tableHeaderPrice}>Harga</th>
                    <th className={usStocksOptionsStyles.tableHeaderVolume}>Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE_DATAS.map((item, index) => (
                    <tr key={index} className={usStocksOptionsStyles.tableData}>
                      <td>
                        <div className={usStocksOptionsStyles.tableDataName}>
                          <PageImage file={item.image} width={40} height={40} alt="asset icon" fit="none" style={{ objectFit: "cover", borderRadius: "50%" }} />
                          <div className={usStocksOptionsStyles.nameContainer}>
                            <div className={usStocksOptionsStyles.symbol}>{item.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className={usStocksOptionsStyles.tableDataPrice}>{item.tableDataPrice}</td>
                      <td className={usStocksOptionsStyles.tableDataPrice}>{item.tableDataPrice2}</td>
                      <td className={usStocksOptionsStyles.tableDataPriceMb}>
                        <div className={usStocksOptionsStyles.price}>{item.tableDataPrice}</div>
                        <div className={usStocksOptionsStyles.priceChange}>{item.tableDataPrice2}</div>
                      </td>
                      <td className={usStocksOptionsStyles.buyButton}>
                        <PageLink href={item.href} target="_blank">
                          <button className={customButtonStyles.button} type="button">Beli</button>
                        </PageLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar ETF AS dengan Harga, Tren Pasar dan Insight Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/us-market/etf">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Pantau harga ETF AS dengan grafik real-time, tren sektor, dan riwayat performa. Bandingkan return dan ikuti pergerakan pasar untuk keputusan investasi lebih cerdas.</p>
              <div className={assetTableHeadStyles.imageContainer}>
                <PageImage file="powerdByPgBejranka.webp" width={65} height={13} alt="symbol" />
              </div>
            </div>
            <div className={usStockExploreAssetsStyles.container}>
              <div className={usStockExploreAssetsStyles.tableContainer}>
                <table className={usStockExploreAssetsStyles.table} aria-label="all crypto assets">
                  <thead>
                    <tr>
                      {TABLE_HEADERS_4.map((item, index) => (
                        <th key={index} className={cn(usStockExploreAssetsStyles.tableHeader, item.className)} colSpan={item.colSpan}>{item.tableHeader}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={usStockExploreAssetsStyles.tableBody}>
                    {TABLE_ROWS_4.map((item, index) => (
                      <tr key={index} className={usStockExploreAssetsStyles.tableRow} style={{ cursor: "pointer" }} id={item.id}>
                        <td className={usStockExploreAssetsStyles.nameCell}>
                          <PageLink href={item.href}>
                            <div className={usStockExploreAssetsStyles.assetInfo}>
                              <PageImage className={usStockExploreAssetsStyles.avatar} file={item.image} alt={item.alt} fit="none" />
                              <div className={usStockExploreAssetsStyles.assetDetails}>
                                <span className={usStockExploreAssetsStyles.assetSymbol}>{item.assetSymbol}</span>
                                <span className={usStockExploreAssetsStyles.assetName}>{item.alt}</span>
                              </div>
                            </div>
                          </PageLink>
                        </td>
                        <td className={usStockExploreAssetsStyles.sparklineMobile}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={cn(usStockExploreAssetsStyles.priceCell, usStockExploreAssetsStyles.priceCellDesktopOnly)} id={item.id2}>
                          <span className={usStockExploreAssetsStyles.priceText}>{item.priceText}</span>
                        </td>
                        <td className={usStockExploreAssetsStyles.priceCell}>
                          <div className={usStockExploreAssetsStyles.priceMobileWrapper}><span>{item.priceText}</span></div>
                          <div className={cn(usStockExploreAssetsStyles.percentageContent, usStockExploreAssetsStyles.red)}><span>{item.span}</span></div>
                        </td>
                        <td className={cn(usStockExploreAssetsStyles.marketCapCell, usStockExploreAssetsStyles.marketCapMobile)}>
                          <div className={usStockExploreAssetsStyles.marketCapWrapper}>
                            <span className={usStockExploreAssetsStyles.marketCapText}>{item.marketCapText}</span>
                          </div>
                        </td>
                        <td className={usStockExploreAssetsStyles.chartCell}>
                          <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                        </td>
                        <td className={usStockExploreAssetsStyles.buyCell}>
                          <PageLink href={item.href2}>
                            <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                          </PageLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar Saham Indonesia & IHSG Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/indo-market/stocks">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>{"Lihat daftar saham Indonesia & pergerakan Indeks Harga Saham Gabungan (IHSG) hari ini. Pantau saham yang lagi naik, top gainers, serta harga real-time emiten di BEI."}</p>
              <div className={assetTableHeadStyles.imageContainer}><ImageIcon style={{ display: "block" }} /></div>
            </div>
            <div className={idStocksExploreAssetStyles.tableContainerWrapper}>
              <table className={idStocksExploreAssetStyles.tableContainer}>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th className={idStocksExploreAssetStyles.chartMobileHeading} />
                    <th className={idStocksExploreAssetStyles.priceHeading}>Harga</th>
                    <th className={idStocksExploreAssetStyles.changingHeading}>Perubahan  (24 jam)</th>
                    <th className={idStocksExploreAssetStyles.chartHeading}>Grafik</th>
                    <th className={idStocksExploreAssetStyles.buyButtonHeading} />
                  </tr>
                </thead>
                <tbody>
                  {TABLE_ROW_HOVERS.map((item, index) => (
                    <tr key={index} className={idStocksExploreAssetStyles.tableRowHover}>
                      <td>
                        <PageLink href={item.href}>
                          <div className={idStocksExploreAssetStyles.assetNameContainer}>
                            <PageImage className={idStocksExploreAssetStyles.assetAvatar} file={item.image} alt={item.alt} fit="none" />
                            <div className={idStocksExploreAssetStyles.assetNameTextContainer}>
                              <div className={idStocksExploreAssetStyles.assetSymbolContainer}>
                                <div className={idStocksExploreAssetStyles.assetSymbol}>{item.assetSymbol}</div>
                              </div>
                              <div className={idStocksExploreAssetStyles.assetName}>{item.alt}</div>
                            </div>
                          </div>
                        </PageLink>
                      </td>
                      <td className={idStocksExploreAssetStyles.assetChartMobile}>
                        <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                      </td>
                      <td className={idStocksExploreAssetStyles.assetPrice}>{item.assetPrice}</td>
                      <td className={idStocksExploreAssetStyles.assetPriceMobileCell}>
                        <div className={cn(idStocksExploreAssetStyles.assetPriceMobile, idStocksExploreAssetStyles.green)}>
                          {item.assetPrice}
                          <span className={idStocksExploreAssetStyles.assetPricePercentage}>{item.assetPricePercentage}</span>
                        </div>
                      </td>
                      <td className={cn(idStocksExploreAssetStyles.assetPriceChange, idStocksExploreAssetStyles.green)}>{item.assetPricePercentage}</td>
                      <td className={idStocksExploreAssetStyles.assetChart}>
                        <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                      </td>
                      <td className={idStocksExploreAssetStyles.buyButton}>
                        <PageLink href={item.href2}>
                          <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                        </PageLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Daftar Reksa Dana & NAB: Return & Tren Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/indo-market/funds">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Lihat harga reksa dana, update NAB, dan insight performa di pasar Indonesia. Bandingkan kategori, pantau riwayat return, dan buat keputusan investasi yang bijak.</p>
              <div className={assetTableHeadStyles.imageContainer}>
                <PageImage file="powerdByPluangGrow.webp" width={65} height={13} alt="symbol" />
              </div>
            </div>
            <div className={mutualFundExploreAssetsStyles.container}>
              <div className={mutualFundExploreAssetsStyles.tableContainer}>
                <table className={mutualFundExploreAssetsStyles.table} aria-label="all mutual fund assets">
                  <thead className={mutualFundExploreAssetsStyles.tableHead}>
                    <tr>
                      <th>Nama</th>
                      <th className={mutualFundExploreAssetsStyles.priceHeader}>Harga</th>
                      <th className={mutualFundExploreAssetsStyles.oneYearReturnHeader}>Keuntungan 1 Thn</th>
                      <th className={mutualFundExploreAssetsStyles.aumHeader}>AUM</th>
                      <th className={mutualFundExploreAssetsStyles.priceMobileHeader}>Harga</th>
                      <th className={mutualFundExploreAssetsStyles.buyCellHeader} />
                    </tr>
                  </thead>
                  <tbody className={mutualFundExploreAssetsStyles.tableBody}>
                    {TABLE_ROWS_5.map((item, index) => (
                      <tr key={index} className={mutualFundExploreAssetsStyles.tableRow}>
                        <td className={mutualFundExploreAssetsStyles.nameCell}>
                          <div className={mutualFundExploreAssetsStyles.assetInfo}>
                            <PageImage className={mutualFundExploreAssetsStyles.avatar} file={item.image} alt={item.alt} fit="none" />
                            <span className={mutualFundExploreAssetsStyles.assetName}>{item.alt}</span>
                          </div>
                        </td>
                        <td className={mutualFundExploreAssetsStyles.priceCell}>
                          <span className={mutualFundExploreAssetsStyles.priceText}>{item.priceText}</span>
                        </td>
                        <td className={mutualFundExploreAssetsStyles.oneYearReturnCell}>
                          <span className={mutualFundExploreAssetsStyles.oneYearReturnText} style={{ color: "#1FC62A" }}>{item.oneYearReturnText}</span>
                        </td>
                        <td className={mutualFundExploreAssetsStyles.aumCell}>
                          <span className={mutualFundExploreAssetsStyles.aumText}>{item.aumText}</span>
                        </td>
                        <td className={mutualFundExploreAssetsStyles.priceMobileCell}>
                          <span className={mutualFundExploreAssetsStyles.priceMobileText}>{item.priceText}</span>
                        </td>
                        <td className={mutualFundExploreAssetsStyles.buyCell}>
                          <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Jelajahi & Bandingkan Investasi Emas: Emas Digital, ETF & Kripto Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/metals-plus/gold">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Jelajahi dan bandingkan berbagai investasi emas di Pluang hari ini, termasuk emas digital, ETF, dan kripto. Pantau performa dalam berbagai periode dan kelola portofolio dengan mudah.</p>
              <div className={assetTableHeadStyles.imageContainer}><Image2Icon style={{ display: "block" }} /></div>
            </div>
            <div className={metalsExploreAssetStyles.container}>
              <div className={metalsExploreAssetStyles.tableContainer}>
                <table className={metalsExploreAssetStyles.table} aria-label="all metals assets">
                  <thead>
                    <tr>
                      {TABLE_HEADERS_5.map((item, index) => (
                        <th key={index} className={cn(metalsExploreAssetStyles.tableHeader, item.className)}>{item.tableHeader}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={metalsExploreAssetStyles.tableBody}>
                    <tr className={metalsExploreAssetStyles.tableRow}>
                      <td className={metalsExploreAssetStyles.nameCell}>
                        <PageLink href="/asset/usstock/GLD/10890">
                          <div className={metalsExploreAssetStyles.assetInfo}>
                            <div>
                              <PageImage className={metalsExploreAssetStyles.avatar} file="gld.svg" alt="SPDR Gold Trust" fit="none" />
                            </div>
                            <div className={metalsExploreAssetStyles.assetDetails}>
                              <span className={metalsExploreAssetStyles.assetSymbol}>GLD</span>
                              <span className={metalsExploreAssetStyles.assetName}>SPDR Gold Trust</span>
                            </div>
                          </div>
                        </PageLink>
                      </td>
                      <td className={cn(metalsExploreAssetStyles.priceCell, metalsExploreAssetStyles.priceCellDesktopOnly)}>$327,79</td>
                      <td className={metalsExploreAssetStyles.changesCell}>
                        <div className={metalsExploreAssetStyles.priceMobileWrapper}>$327,79</div>
                        <div className={cn(metalsExploreAssetStyles.percentageContent, metalsExploreAssetStyles.green)}><span>+1,70%</span></div>
                      </td>
                      <td className={metalsExploreAssetStyles.buyCell}>
                        <PageLink href="https://trade.pluang.com/trade/GLD">
                          <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                        </PageLink>
                      </td>
                    </tr>
                    <tr className={metalsExploreAssetStyles.tableRow}>
                      <td className={metalsExploreAssetStyles.nameCell}>
                        <PageLink href="/asset/gold">
                          <div className={metalsExploreAssetStyles.assetInfo}>
                            <div>
                              <PageImage className={metalsExploreAssetStyles.avatar} file="gold.svg" alt="Emas" fit="none" />
                            </div>
                            <div className={metalsExploreAssetStyles.assetDetails}>
                              <span className={metalsExploreAssetStyles.assetSymbol}>GOLD</span>
                              <span className={metalsExploreAssetStyles.assetName}>Emas</span>
                            </div>
                          </div>
                        </PageLink>
                      </td>
                      <td className={cn(metalsExploreAssetStyles.priceCell, metalsExploreAssetStyles.priceCellDesktopOnly)}>Rp2.200.376</td>
                      <td className={metalsExploreAssetStyles.changesCell}>
                        <div className={metalsExploreAssetStyles.priceMobileWrapper}>Rp2.200.376</div>
                        <div className={cn(metalsExploreAssetStyles.percentageContent, metalsExploreAssetStyles.green)}><span>+1,01%</span></div>
                      </td>
                      <td className={metalsExploreAssetStyles.buyCell}>
                        <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                      </td>
                    </tr>
                    {TABLE_ROWS_6.map((item, index) => (
                      <tr key={index} className={metalsExploreAssetStyles.tableRow}>
                        <td className={metalsExploreAssetStyles.nameCell}>
                          <PageLink href={item.href}>
                            <div className={metalsExploreAssetStyles.assetInfo}>
                              <div>
                                <PageImage className={metalsExploreAssetStyles.avatar} file={item.image} alt={item.alt} fit="none" />
                              </div>
                              <div className={metalsExploreAssetStyles.assetDetails}>
                                <span className={metalsExploreAssetStyles.assetSymbol}>{item.assetSymbol}</span>
                                <span className={metalsExploreAssetStyles.assetName}>{item.alt}</span>
                              </div>
                            </div>
                          </PageLink>
                        </td>
                        <td className={cn(metalsExploreAssetStyles.priceCell, metalsExploreAssetStyles.priceCellDesktopOnly)}>{item.priceCellDesktopOnly}</td>
                        <td className={metalsExploreAssetStyles.changesCell}>
                          <div className={metalsExploreAssetStyles.priceMobileWrapper}>{item.priceCellDesktopOnly}</div>
                          <div className={cn(metalsExploreAssetStyles.percentageContent, metalsExploreAssetStyles.green)}><span>{item.span}</span></div>
                        </td>
                        <td className={metalsExploreAssetStyles.buyCell}>
                          <PageLink href={item.href2}>
                            <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                          </PageLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={cn(assetTableHeadStyles.container, assetTableHeadStyles.containerWithPadding)}>
              <div className={assetTableHeadStyles.headerRow}>
                <h2 className={assetTableHeadStyles.title}>{" Harga Perak (Silver) – Grafik & Tren Pasar Hari Ini"}</h2>
                <PageLink className={assetTableHeadStyles.seeAllLink} href="/explore/metals-plus/silver">
                  <span className={assetTableHeadStyles.seeAllText}>Lihat selengkapnya</span>
                  <PageImage className={assetTableHeadStyles.arrowIcon} file="rightArrowPurple.webp" width={11} height={8} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                </PageLink>
              </div>
              <p className={assetTableHeadStyles.description}>Pantau harga perak (silver) hari ini secara real-time lengkap dengan grafik, tren pasar, dan data performa. Bandingkan pergerakan dan pantau riwayat harga untuk keputusan investasi yang lebih yakin.</p>
              <div className={assetTableHeadStyles.imageContainer} />
            </div>
            <div className={metalsExploreAssetStyles.container}>
              <div className={metalsExploreAssetStyles.tableContainer}>
                <table className={metalsExploreAssetStyles.table} aria-label="all metals assets">
                  <thead>
                    <tr>
                      {TABLE_HEADERS_6.map((item, index) => (
                        <th key={index} className={cn(metalsExploreAssetStyles.tableHeader, item.className)}>{item.tableHeader}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={metalsExploreAssetStyles.tableBody}>
                    <tr className={metalsExploreAssetStyles.tableRow}>
                      <td className={metalsExploreAssetStyles.nameCell}>
                        <PageLink href="/asset/usstock/SLV/10732">
                          <div className={metalsExploreAssetStyles.assetInfo}>
                            <div>
                              <PageImage className={metalsExploreAssetStyles.avatar} file="slv.svg" alt="iShares Silver Trust" fit="none" />
                            </div>
                            <div className={metalsExploreAssetStyles.assetDetails}>
                              <span className={metalsExploreAssetStyles.assetSymbol}>SLV</span>
                              <span className={metalsExploreAssetStyles.assetName}>iShares Silver Trust</span>
                            </div>
                          </div>
                        </PageLink>
                      </td>
                      <td className={cn(metalsExploreAssetStyles.priceCell, metalsExploreAssetStyles.priceCellDesktopOnly)}>$38,62</td>
                      <td className={metalsExploreAssetStyles.changesCell}>
                        <div className={metalsExploreAssetStyles.priceMobileWrapper}>$38,62</div>
                        <div className={cn(metalsExploreAssetStyles.percentageContent, metalsExploreAssetStyles.green)}><span>+6,07%</span></div>
                      </td>
                      <td className={metalsExploreAssetStyles.buyCell}>
                        <PageLink href="https://trade.pluang.com/trade/SLV">
                          <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                        </PageLink>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={allAssetsStyles.assetContainerRight}>
        <div className={allAssetsStyles.internalContainerRight}>
          {MARKET_CONTAINERS.map((item, index) => (
            <div key={index} className={assetMarketsStyles.marketContainer}>
              <div className={assetMarketsStyles.categoryContainer}>
                <div className={assetMarketsStyles.assetTitle}>
                  <div className={cn("subtitle-1", assetMarketsStyles.contentBlack)}>{item.contentBlack}</div>
                </div>
                <MarketSentiment sentiment={item.sentiment} />
              </div>
              <div className={assetMarketsStyles.assetsCardContainer}>
                <div className={assetMarketsStyles.assetsCardContainerInner}>
                  {item.assetContainers.map((item, index) => (
                    <PageLink key={index} className={assetMarketsStyles.assetContainer} href={item.href}>
                      <div className={assetMarketsStyles.nameContainer}>
                        <div className={cn("caption-text", assetMarketsStyles.contentBlack)}>{item.contentBlack}</div>
                        <ContentBlackIcon style={{ display: "block" }} />
                      </div>
                      <div className={assetMarketsStyles.sparklineContainer}>
                        <PageImage className={sparklineStyles.sparkline} file={item.image} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                      </div>
                      <div className={assetMarketsStyles.valueContainer}>
                        <div className="caption-text" style={{ color: item.color }}>{item.div}</div>
                        <div className="caption-text" style={{ color: item.color }}>{item.div2}</div>
                      </div>
                    </PageLink>
                  ))}
                </div>
                <div className={assetMarketsStyles.commoditiesInfo} />
              </div>
            </div>
          ))}
          {MARKET_CONTAINERS_2.map((item, index) => (
            <div key={index} className={assetMarketsStyles.marketContainer}>
              <div className={assetMarketsStyles.categoryContainer}>
                <div className={assetMarketsStyles.assetTitle}>
                  <div className={cn("subtitle-1", assetMarketsStyles.contentBlack)}>{item.contentBlack}</div>
                </div>
              </div>
              <div className={assetMarketsStyles.assetsCardContainer}>
                <div className={assetMarketsStyles.assetsCardContainerInner}>
                  {item.assetContainers.map((item, index) => (
                    <div key={index} className={assetMarketsStyles.assetContainer}>
                      <div className={assetMarketsStyles.nameContainer}>
                        <div className={cn("caption-text", assetMarketsStyles.contentBlack)}>{item.contentBlack}</div>
                      </div>
                      <div className={assetMarketsStyles.valueContainer}>
                        <div className="caption-text" style={{ color: item.color }}>{item.div}</div>
                        <div className="caption-text" style={{ color: item.color }}>{item.div2}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={assetMarketsStyles.commoditiesInfo}>{item.commoditiesInfo}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
