import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import sparklineStyles from "../../shared/styles/sparkline.module.css";
import commodityTableSectionStyles from "./commodity-table-section.module.css";

const STOCK_INFOS = [
  {
    image: "ukousd.png",
    alt: "UKOUSD",
    stockName: "Minyak Mentah Brent",
    span: "$88,65",
    image2: "commodities-10000-1y.png",
    className: commodityTableSectionStyles.positive,
    desktopView: "+44,99%",
    span2: " $88,65",
    positive: " +44,99%",
  },
  {
    image: "xagusd.png",
    alt: "XAGUSD",
    stockName: "Perak",
    span: "$42,07",
    image2: "commodities-10001-1y.png",
    className: commodityTableSectionStyles.negative,
    desktopView: "-41,24%",
    span2: " $42,07",
    positive: " -41,24%",
  },
  {
    image: "xauusd.png",
    alt: "XAUUSD",
    stockName: "Emas",
    span: "$3.555,98",
    image2: "commodities-10002-1y.png",
    className: commodityTableSectionStyles.negative,
    desktopView: "-17,66%",
    span2: " $3.555,98",
    positive: " -17,66%",
  },
];

export function CommodityTableSection() {
  return (
    <div className={commodityTableSectionStyles.marketSection}>
      <div className={commodityTableSectionStyles.container}>
        <div className={commodityTableSectionStyles.titleContent}>
          <h2 className={commodityTableSectionStyles.tableTitle}>Jelajahi Pasar Komoditas</h2>
          <div className={commodityTableSectionStyles.tableDescription}>Pantau harga terbaru emas, perak, dan minyak mentah. Buka posisi long atau short dengan leverage hingga 100x.</div>
        </div>
        <div className={commodityTableSectionStyles.rightWrapper}>
          <table className={commodityTableSectionStyles.stockTable}>
            <thead>
              <tr>
                <th>Nama Aset</th>
                <th className={cn(commodityTableSectionStyles.desktopView, commodityTableSectionStyles.widthAdjust)}><span>Harga</span></th>
                <th className={cn(commodityTableSectionStyles.centerAlign, commodityTableSectionStyles.widthAdjust)}><span>Pasar</span></th>
                <th className={cn(commodityTableSectionStyles.leftPadding, commodityTableSectionStyles.desktopView, commodityTableSectionStyles.centerAlign)}><span>24h Change</span></th>
                <th className={commodityTableSectionStyles.mobileView}><span>Harga</span></th>
              </tr>
            </thead>
            <tbody>
              {STOCK_INFOS.map((item, index) => (
                <tr key={index}>
                  <td>
                    <span className={commodityTableSectionStyles.stockInfo}>
                      <PageImage file={item.image} width={40} height={40} alt={item.alt} />
                      <span>
                        <div>{item.alt}</div>
                        <div className={commodityTableSectionStyles.stockName}>{item.stockName}</div>
                      </span>
                    </span>
                  </td>
                  <td className={commodityTableSectionStyles.desktopView}><span>{item.span}</span></td>
                  <td className={commodityTableSectionStyles.alignMobileView}>
                    <PageImage className={sparklineStyles.sparkline} file={item.image2} width={80} height={36} alt="Grafik pasar live di Pluang - harga real-time" />
                  </td>
                  <td className={cn(commodityTableSectionStyles.changeValue, commodityTableSectionStyles.desktopView, item.className)}>
                    <span className={commodityTableSectionStyles.desktopView}>{item.desktopView}</span>
                  </td>
                  <td className={commodityTableSectionStyles.mobileView}>
                    <div className={cn(commodityTableSectionStyles.mobileView, commodityTableSectionStyles.columnList)}>
                      <span>{item.span2}</span>
                      <span className={cn(commodityTableSectionStyles.changeValue, item.className)}>{item.positive}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
