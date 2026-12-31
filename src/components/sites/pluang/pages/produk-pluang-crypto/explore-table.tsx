import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import exploreTableStyles from "./explore-table.module.css";

const ALIGN_LEFTS: { className?: string; alignLeft: ReactNode }[] = [
  {
    className: exploreTableStyles.alignLeft,
    alignLeft: <span className={exploreTableStyles.caption}>Harga</span>,
  },
  { alignLeft: <span className={exploreTableStyles.caption}>Markets</span> },
  { alignLeft: <span className={exploreTableStyles.caption}>Perubahan (24 jam)</span> },
  { className: exploreTableStyles.alignRight, alignLeft: null },
];

const ASSET_INFOS = [
  {
    href: "/asset/crypto/BTC/10000",
    image: "btc_v1.svg",
    assetName: "Bitcoin",
    assetSymbol: "BTC",
    bodyText: "Rp18.988,3T",
    image2: "cryptocurrency-10000-1d.png",
    bodyText2: "Rp907.302.368",
    percentageColor: "#1FC62A",
    priceChange: "3,03",
    percentageChange: "+3,03%",
  },
  {
    href: "/asset/crypto/ETH/10001",
    image: "eth_v1.svg",
    assetName: "Ethereum",
    assetSymbol: "ETH",
    bodyText: "Rp3.721,1T",
    image2: "cryptocurrency-10001-1d.png",
    bodyText2: "Rp29.293.902",
    percentageColor: "#1FC62A",
    priceChange: "2,74",
    percentageChange: "+2,74%",
  },
  {
    href: "/asset/crypto/USDT/10005",
    image: "usdt_v1.svg",
    assetName: "Tether USDT",
    assetSymbol: "USDT",
    bodyText: "Rp3.132,8T",
    image2: "cryptocurrency-10005-1d.png",
    bodyText2: "Rp18.450",
    percentageColor: "#FF504B",
    priceChange: "-0,12",
    percentageChange: "-0,12%",
  },
  {
    href: "/asset/crypto/USDC/10203",
    image: "usdc_v1.svg",
    assetName: "USDC",
    assetSymbol: "USDC",
    bodyText: "Rp1.276,4T",
    image2: "cryptocurrency-10203-1d.png",
    bodyText2: "Rp18.465",
    percentageColor: "#FF504B",
    priceChange: "-0,11",
    percentageChange: "-0,11%",
  },
  {
    href: "/asset/crypto/BNB/10002",
    image: "bnb_v1.svg",
    assetName: "Binance Coin",
    assetSymbol: "BNB",
    bodyText: "Rp1.148,5T",
    image2: "cryptocurrency-10002-1d.png",
    bodyText2: "Rp8.517.490",
    percentageColor: "#1FC62A",
    priceChange: "1,72",
    percentageChange: "+1,72%",
  },
  {
    href: "/asset/crypto/XRP/10008",
    image: "xrp_v1.svg",
    assetName: "Ripple",
    assetSymbol: "XRP",
    bodyText: "Rp890,4T",
    image2: "cryptocurrency-10008-1d.png",
    bodyText2: "Rp13.963",
    percentageColor: "#FF504B",
    priceChange: "-1,02",
    percentageChange: "-1,02%",
  },
  {
    href: "/asset/crypto/SOL/10032",
    image: "sol_v1.svg",
    assetName: "Solana",
    assetSymbol: "SOL",
    bodyText: "Rp689,6T",
    image2: "cryptocurrency-10032-1d.png",
    bodyText2: "Rp1.116.739",
    percentageColor: "#1FC62A",
    priceChange: "1,69",
    percentageChange: "+1,69%",
  },
  {
    href: "/asset/crypto/TRX/10015",
    image: "trx_v1.svg",
    assetName: "TRON",
    assetSymbol: "TRX",
    bodyText: "Rp504,3T",
    image2: "cryptocurrency-10015-1d.png",
    bodyText2: "Rp5.280",
    percentageColor: "#FF504B",
    priceChange: "-0,13",
    percentageChange: "-0,13%",
  },
  {
    href: "/asset/crypto/HYPE/10517",
    image: "hype_v1.svg",
    assetName: "Hyperliquid",
    assetSymbol: "HYPE",
    bodyText: "Rp327,6T",
    image2: "cryptocurrency-10517-1d.png",
    bodyText2: "Rp1.210.794",
    percentageColor: "#1FC62A",
    priceChange: "6,9",
    percentageChange: "+6,9%",
  },
  {
    href: "/asset/crypto/STETH/10666",
    image: "steth_v1.svg",
    assetName: "Lido Staked Ether",
    assetSymbol: "STETH",
    bodyText: "Rp292,6T",
    image2: "cryptocurrency-10666-1d.png",
    bodyText2: "Rp29.235.686",
    percentageColor: "#1FC62A",
    priceChange: "2,9",
    percentageChange: "+2,9%",
  },
];

export function ExploreTable() {
  return (
    <div className="body-container">
      <div className={exploreTableStyles.header}>
        <h2 className={exploreTableStyles.title}>Eksplor Aset Crypto</h2>
      </div>
      <div className={exploreTableStyles.tableWrapper}>
        <div className={exploreTableStyles.tableContainer}>
          <table className={exploreTableStyles.table}>
            <thead>
              <tr>
                <th className={cn(exploreTableStyles.showInMobile, exploreTableStyles.mbHeadTable)}><span className={exploreTableStyles.caption}>Nama</span></th>
                <th className={exploreTableStyles.hideInMobile}><span className={exploreTableStyles.caption}>Nama</span></th>
                <th className={exploreTableStyles.hideInTab}><span className={exploreTableStyles.caption}>Market Cap</span></th>
                <th className={cn(exploreTableStyles.showInMobile, exploreTableStyles.mbHeadTable, exploreTableStyles.alignRight)} colSpan={2}><span className={exploreTableStyles.caption}>Harga</span></th>
                {ALIGN_LEFTS.map((item, index) => (
                  <th key={index} className={cn(exploreTableStyles.hideInMobile, item.className)}>{item.alignLeft}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ASSET_INFOS.map((item, index) => (
                <tr key={index}>
                  <td>
                    <PageLink href={item.href}>
                      <div className={exploreTableStyles.assetInfo}>
                        <div className={exploreTableStyles.assetIcon}>
                          <PageImage file={item.image} width={100} height={100} alt="Ikon aset - trading kripto, saham, dan emas di Pluang" />
                        </div>
                        <div className={exploreTableStyles.assetText}>
                          <span className={cn("lineClamp1", exploreTableStyles.assetName)}>{item.assetName}</span>
                          <span className={cn("lineClamp1", exploreTableStyles.assetSymbol)}>{item.assetSymbol}</span>
                        </div>
                      </div>
                    </PageLink>
                  </td>
                  <td className={exploreTableStyles.hideInTab}>
                    <PageLink href={item.href}><span className={exploreTableStyles.bodyText}>{item.bodyText}</span></PageLink>
                  </td>
                  <td className={exploreTableStyles.showInMobile}>
                    <PageLink href={item.href}>
                      <div className={exploreTableStyles.sparklineMobile}>
                        <PageImage file={item.image2} width={100} height={100} alt="Grafik pasar live di Pluang - harga real-time" />
                      </div>
                    </PageLink>
                  </td>
                  <td className={exploreTableStyles.hideInMobile}>
                    <PageLink href={item.href}><span className={exploreTableStyles.bodyText}>{item.bodyText2}</span></PageLink>
                  </td>
                  <td className={exploreTableStyles.hideInMobile}>
                    <PageLink href={item.href}>
                      <div className={exploreTableStyles.sparklineDesktop}>
                        <PageImage file={item.image2} width={100} height={100} alt="Grafik pasar live di Pluang - harga real-time" />
                      </div>
                    </PageLink>
                  </td>
                  <td className={cn(exploreTableStyles.showInMobile, exploreTableStyles.alignRight)} style={{ "--percentage-color": item.percentageColor } as CSSProperties}>
                    <span className={exploreTableStyles.pricePrimary}>{item.bodyText2}</span>
                    <span className={exploreTableStyles.priceChange}>{item.priceChange}</span>
                  </td>
                  <td className={exploreTableStyles.hideInMobile} style={{ "--percentage-color": item.percentageColor } as CSSProperties}>
                    <PageLink href={item.href}>
                      <span className={exploreTableStyles.percentageChange}>{item.percentageChange}</span>
                    </PageLink>
                  </td>
                  <td className={cn(exploreTableStyles.hideInMobile, exploreTableStyles.alignRight, exploreTableStyles.btnCell)}>
                    <PageLink href={item.href}>
                      <button className={cn(customButtonStyles.button, customButtonStyles.buttonSmallMobile, exploreTableStyles.tableButton)} type="button">Beli</button>
                    </PageLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className={exploreTableStyles.footer}>
        <PageLink href="/explore/crypto/spot">
          <button className={cn(customButtonStyles.button, customButtonStyles.buttonSmallMobile, exploreTableStyles.seeAllButton)} type="button">Lihat Semua Aset</button>
        </PageLink>
      </div>
    </div>
  );
}
