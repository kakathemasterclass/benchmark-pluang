import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { TradeButton } from "../../shared/trade-button";
import sparklineStyles from "../../shared/styles/sparkline.module.css";
import indoStockTableSectionStyles from "./indo-stock-table-section.module.css";
import assetBuyButtonStyles from "../../shared/styles/asset-buy-button.module.css";

const TEXT_RIGHTS: { className: string; colSpan?: number; textRight: ReactNode }[] = [
  {
    className: cn(indoStockTableSectionStyles.showInMobile, indoStockTableSectionStyles.textRight),
    colSpan: 2,
    textRight: <span className={indoStockTableSectionStyles.caption}>Harga</span>,
  },
  {
    className: cn(indoStockTableSectionStyles.hideInMobile, indoStockTableSectionStyles.textLeft, indoStockTableSectionStyles.alignCenter),
    textRight: <span className={indoStockTableSectionStyles.caption}>Harga</span>,
  },
  {
    className: cn(indoStockTableSectionStyles.hideInMobile, indoStockTableSectionStyles.textLeft),
    textRight: <span className={indoStockTableSectionStyles.caption}>Pasar</span>,
  },
  {
    className: cn(indoStockTableSectionStyles.hideInMobile, indoStockTableSectionStyles.textLeft),
    textRight: <span className={indoStockTableSectionStyles.caption}>Pergerakan 1D</span>,
  },
  {
    className: cn(indoStockTableSectionStyles.hideInMobile, indoStockTableSectionStyles.textRight),
    textRight: null,
  },
];

const TR_CLICKABLES = [
  {
    href: "/asset/indo-stock/BBCA",
    image: "bbca.svg",
    lineClamp: "BBCA",
    lineClamp2: "Bank Central Asia Tbk",
    image2: "indo_stock-10020-1d.png",
    body1: "Rp6.050",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+1,26%",
    href2: "https://trade.pluang.com/trade/BBCA-IDSS",
  },
  {
    href: "/asset/indo-stock/BBRI",
    image: "bbri.svg",
    lineClamp: "BBRI",
    lineClamp2: "Bank Rakyat Indonesia Persero Tbk",
    image2: "indo_stock-10718-1d.png",
    body1: "Rp3.060",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+0,66%",
    href2: "https://trade.pluang.com/trade/BBRI-IDSS",
  },
  {
    href: "/asset/indo-stock/BMRI",
    image: "bmri.svg",
    lineClamp: "BMRI",
    lineClamp2: "Bank Mandiri Persero Tbk",
    image2: "indo_stock-10610-1d.png",
    body1: "Rp4.040",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+1,00%",
    href2: "https://trade.pluang.com/trade/BMRI-IDSS",
  },
  {
    href: "/asset/indo-stock/BREN",
    image: "bren.svg",
    lineClamp: "BREN",
    lineClamp2: "Barito Renewables Energy Tbk",
    image2: "indo_stock-10695-1d.png",
    body1: "Rp2.960",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+3,14%",
    href2: "https://trade.pluang.com/trade/BREN-IDSS",
  },
  {
    href: "/asset/indo-stock/BYAN",
    image: "byan.svg",
    lineClamp: "BYAN",
    lineClamp2: "Bayan Resources Tbk.",
    image2: "indo_stock-10048-1d.png",
    body1: "Rp8.100",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+0,93%",
    href2: "https://trade.pluang.com/trade/BYAN-IDSS",
  },
  {
    href: "/asset/indo-stock/DCII",
    image: "dcii.svg",
    lineClamp: "DCII",
    lineClamp2: "DCI Indonesia Tbk",
    image2: "indo_stock-10592-1d.png",
    body1: "Rp114.300",
    className: indoStockTableSectionStyles.textNegative,
    textPositive: "-0,26%",
    href2: "https://trade.pluang.com/trade/DCII-IDSS",
  },
  {
    href: "/asset/indo-stock/AMMN",
    image: "ammn.svg",
    lineClamp: "AMMN",
    lineClamp2: "Amman Mineral Internasional Tbk",
    image2: "indo_stock-10334-1d.png",
    body1: "Rp3.190",
    className: indoStockTableSectionStyles.textNegative,
    textPositive: "-4,20%",
    href2: "https://trade.pluang.com/trade/AMMN-IDSS",
  },
  {
    href: "/asset/indo-stock/ASII",
    image: "asii.svg",
    lineClamp: "ASII",
    lineClamp2: "Astra International Tbk",
    image2: "indo_stock-10459-1d.png",
    body1: "Rp5.525",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+0,45%",
    href2: "https://trade.pluang.com/trade/ASII-IDSS",
  },
  {
    href: "/asset/indo-stock/TLKM",
    image: "tlkm.svg",
    lineClamp: "TLKM",
    lineClamp2: "Telkom Indonesia (Persero) Tbk.",
    image2: "indo_stock-10175-1d.png",
    body1: "Rp2.170",
    className: indoStockTableSectionStyles.textNegative,
    textPositive: "-0,46%",
    href2: "https://trade.pluang.com/trade/TLKM-IDSS",
  },
  {
    href: "/asset/indo-stock/DNET",
    image: "dnet.svg",
    lineClamp: "DNET",
    lineClamp2: "Indoritel Makmur Internasional Tbk.",
    image2: "indo_stock-10711-1d.png",
    body1: "Rp10.100",
    className: indoStockTableSectionStyles.textPositive,
    textPositive: "+1,00%",
    href2: "https://trade.pluang.com/trade/DNET-IDSS",
  },
];

export function IndoStockTableSection() {
  return (
    <div className="body-container">
      <h2 className={indoStockTableSectionStyles.heading}>Eksplor 950+ Saham Indonesia</h2>
      <div className={indoStockTableSectionStyles.description}>{"Trading semua saham perusahaan Indonesia seperti saham BBCA, BBRI, GOTO, dan saham lain yang terdaftar di Bursa Efek Indonesia (BEI). "}</div>
      <div className={indoStockTableSectionStyles.tableContainer}>
        <div className={indoStockTableSectionStyles.tableWrapper}>
          <table className={indoStockTableSectionStyles.table}>
            <thead>
              <tr className={indoStockTableSectionStyles.thContainer}>
                <th className={indoStockTableSectionStyles.thName}>
                  <span className={indoStockTableSectionStyles.caption}>
                    <span className={indoStockTableSectionStyles.showInMobile}>Nama</span>
                    <span className={indoStockTableSectionStyles.hideInMobile}>Nama</span>
                  </span>
                </th>
                {TEXT_RIGHTS.map((item, index) => (
                  <th key={index} className={cn(indoStockTableSectionStyles.th, item.className)} colSpan={item.colSpan}>{item.textRight}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TR_CLICKABLES.map((item, index) => (
                <tr key={index} className={indoStockTableSectionStyles.trClickable}>
                  <td className={indoStockTableSectionStyles.tdName}>
                    <PageLink href={item.href} target="_self">
                      <span>
                        <div className={indoStockTableSectionStyles.assetInfo}>
                          <div className={indoStockTableSectionStyles.assetIconWrapper}>
                            <PageImage file={item.image} width={40} height={40} alt="Ikon aset - trading kripto, saham, dan emas di Pluang" />
                          </div>
                          <div className={indoStockTableSectionStyles.assetText}>
                            <span className={cn(indoStockTableSectionStyles.body1, indoStockTableSectionStyles.textBlack, indoStockTableSectionStyles.lineClamp)}>{item.lineClamp}</span>
                            <span className={cn(indoStockTableSectionStyles.body2, indoStockTableSectionStyles.textGray, indoStockTableSectionStyles.lineClamp)}>{item.lineClamp2}</span>
                          </div>
                        </div>
                      </span>
                    </PageLink>
                  </td>
                  <td className={cn(indoStockTableSectionStyles.td, indoStockTableSectionStyles.showInMobile)}>
                    <PageLink href={item.href} target="_self">
                      <span>
                        <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                      </span>
                    </PageLink>
                  </td>
                  <td className={cn(indoStockTableSectionStyles.td, indoStockTableSectionStyles.hideInMobile, indoStockTableSectionStyles.alignCenter)}>
                    <PageLink href={item.href} target="_self">
                      <span>
                        <span className={indoStockTableSectionStyles.body1}>{item.body1}</span>
                      </span>
                    </PageLink>
                  </td>
                  <td className={cn(indoStockTableSectionStyles.td, indoStockTableSectionStyles.hideInMobile, indoStockTableSectionStyles.alignCenter)}>
                    <PageLink href={item.href} target="_self">
                      <span>
                        <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                      </span>
                    </PageLink>
                  </td>
                  <td className={cn(indoStockTableSectionStyles.td, indoStockTableSectionStyles.showInMobile, indoStockTableSectionStyles.textRight)}>
                    <PageLink href={item.href} target="_self">
                      <span>
                        <span className={indoStockTableSectionStyles.body1}>{item.body1}</span>
                        <span className={cn(indoStockTableSectionStyles.body2, item.className)}>{item.textPositive}</span>
                      </span>
                    </PageLink>
                  </td>
                  <td className={cn(indoStockTableSectionStyles.td, indoStockTableSectionStyles.hideInMobile)}>
                    <PageLink href={item.href} target="_self">
                      <span>
                        <span className={cn(indoStockTableSectionStyles.body2, indoStockTableSectionStyles.alignCenter, item.className)}>{item.textPositive}</span>
                      </span>
                    </PageLink>
                  </td>
                  <td className={cn(indoStockTableSectionStyles.td, indoStockTableSectionStyles.tdBtn, indoStockTableSectionStyles.hideInMobile)}>
                    <PageLink href={item.href2} target="_self">
                      <span>
                        <TradeButton className={assetBuyButtonStyles.assetBuyButton}>Beli</TradeButton>
                      </span>
                    </PageLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={indoStockTableSectionStyles.seeAllWrapper}>
          <PageLink className={indoStockTableSectionStyles.btnSeeAll} href="/explore/indo-market/stocks" target="_self"><span>Lihat Semua Aset</span></PageLink>
        </div>
      </div>
    </div>
  );
}
