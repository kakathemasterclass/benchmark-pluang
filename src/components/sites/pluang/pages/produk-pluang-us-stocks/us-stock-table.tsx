import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import usStockTableStyles from "./us-stock-table.module.css";

const TABLE_CELLS: { className?: string; showInMobiles: { className?: string; showInMobile: ReactNode }[] }[] = [
  {
    showInMobiles: [
      { className: usStockTableStyles.showInMobile, showInMobile: "Nama" },
      { className: usStockTableStyles.hideInMobile, showInMobile: "Nama" },
    ],
  },
  {
    className: usStockTableStyles.hideInTab,
    showInMobiles: [
      { showInMobile: "Market Cap" },
    ],
  },
  {
    className: usStockTableStyles.showInMobile,
    showInMobiles: [
      { showInMobile: null },
    ],
  },
  {
    className: cn(usStockTableStyles.tableCellRight, usStockTableStyles.showInMobile),
    showInMobiles: [
      { showInMobile: "Harga" },
    ],
  },
  {
    className: cn(usStockTableStyles.tableCellLeft, usStockTableStyles.hideInMobile),
    showInMobiles: [
      { showInMobile: "Harga" },
    ],
  },
  {
    className: usStockTableStyles.hideInMobile,
    showInMobiles: [
      { showInMobile: "Markets" },
    ],
  },
  {
    className: usStockTableStyles.hideInMobile,
    showInMobiles: [
      { showInMobile: "Perubahan (24 jam)" },
    ],
  },
  {
    className: cn(usStockTableStyles.tableCellRight, usStockTableStyles.hideInMobile),
    showInMobiles: [],
  },
];

const TABLE_ROW_CLICKABLES = [
  {
    href: "/asset/usstock/AAPL/10003",
    image: "aapl.svg",
    textPrimary: "AAPL",
    textSecondary: "Apple Inc",
    textBody2: "$4,9T",
    image2: "globalStock-10003-1d.png",
    textBody22: "$339,98",
    color: "#FF504B",
    percentageText: "-0,40%",
  },
  {
    href: "/asset/usstock/GOOG/10006",
    image: "goog.svg",
    textPrimary: "GOOG",
    textSecondary: "Google Inc",
    textBody2: "$3,4T",
    image2: "globalStock-10006-1d.png",
    textBody22: "$278,39",
    color: "#FF504B",
    percentageText: "-0,43%",
  },
  {
    href: "/asset/usstock/GOOGL/10787",
    image: "googl.svg",
    textPrimary: "GOOGL",
    textSecondary: "Alphabet Inc Class A",
    textBody2: "$3,4T",
    image2: "globalStock-10787-1d.png",
    textBody22: "$282,05",
    color: "#FF504B",
    percentageText: "-0,43%",
  },
  {
    href: "/asset/usstock/MSFT/10004",
    image: "msft.svg",
    textPrimary: "MSFT",
    textSecondary: "Microsoft",
    textBody2: "$3,4T",
    image2: "globalStock-10004-1d.png",
    textBody22: "$462,17",
    color: "#FF504B",
    percentageText: "-0,58%",
  },
  {
    href: "/asset/usstock/NVDA/10058",
    image: "nvda.svg",
    textPrimary: "NVDA",
    textSecondary: "Nvidia Corp",
    textBody2: "$3,3T",
    image2: "globalStock-10058-1d.png",
    textBody22: "$136,57",
    color: "#FF504B",
    percentageText: "-0,20%",
  },
  {
    href: "/asset/usstock/AMZN/10002",
    image: "amzn.svg",
    textPrimary: "AMZN",
    textSecondary: "Amazon.com Inc",
    textBody2: "$2,9T",
    image2: "globalStock-10002-1d.png",
    textBody22: "$271,84",
    color: "#FF504B",
    percentageText: "-0,77%",
  },
  {
    href: "/asset/usstock/SPCX/11239",
    image: "spcx.svg",
    textPrimary: "SPCX",
    textSecondary: "SpaceX",
    textBody2: "$2,1T",
    image2: "globalStock-11239-1d.png",
    textBody22: "$151",
    color: "#1FC62A",
    percentageText: "+0,66%",
  },
  {
    href: "/asset/usstock/ANTx/11677",
    image: "antx.svg",
    textPrimary: "ANTx",
    textSecondary: "Anthropic Tokenized Stock",
    textBody2: "$2,1T",
    image2: "globalStock-11677-1d.png",
    textBody22: "$153,37",
    color: "#FF504B",
    percentageText: "-4,13%",
  },
  {
    href: "/asset/usstock/AVGO/10379",
    image: "avgo.svg",
    textPrimary: "AVGO",
    textSecondary: "Broadcom Inc",
    textBody2: "$1,9T",
    image2: "globalStock-10379-1d.png",
    textBody22: "$393,69",
    color: "#FF504B",
    percentageText: "-0,81%",
  },
  {
    href: "/asset/usstock/META/10005",
    image: "meta.svg",
    textPrimary: "META",
    textSecondary: "Meta Platforms Inc",
    textBody2: "$1,8T",
    image2: "globalStock-10005-1d.png",
    textBody22: "$705,19",
    color: "#FF504B",
    percentageText: "-0,69%",
  },
];

export function UsStockTable() {
  return (
    <div className="body-container">
      <h2 className={usStockTableStyles.title}>Eksplor Saham AS</h2>
      <div className={usStockTableStyles.table}>
        <div className={usStockTableStyles.tableHead}>
          <div className={usStockTableStyles.tableRow}>
            {TABLE_CELLS.map((item, index) => (
              <div key={index} className={cn(usStockTableStyles.tableCell, item.className)}>
                {item.showInMobiles.map((item, index) => (
                  <span key={index} className={cn(usStockTableStyles.textCaption, item.className)}>{item.showInMobile}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className={usStockTableStyles.tableBody}>
          {TABLE_ROW_CLICKABLES.map((item, index) => (
            <div key={index} className={cn(usStockTableStyles.tableRow, usStockTableStyles.tableRowClickable)}>
              <div className={usStockTableStyles.tableCell}>
                <PageLink href={item.href}>
                  <div className={usStockTableStyles.cellContent}>
                    <div className={usStockTableStyles.iconWrapper}>
                      <PageImage className={usStockTableStyles.icon} file={item.image} width={40} height={40} alt="Ikon aset - trading kripto, saham, dan emas di Pluang" />
                    </div>
                    <div className={usStockTableStyles.textWrapper}>
                      <div className={cn("lineClamp1", usStockTableStyles.textPrimary)}>{item.textPrimary}</div>
                      <div className={cn("lineClamp1", usStockTableStyles.textSecondary)}>{item.textSecondary}</div>
                    </div>
                  </div>
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.hideInTab)}>
                <PageLink href={item.href}>
                  <span className={usStockTableStyles.textBody2}>{item.textBody2}</span>
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.showInMobile)}>
                <PageLink href={item.href}>
                  <PageImage className={usStockTableStyles.sparklineMobile} file={item.image2} width={40} height={40} alt="Grafik pasar live di Pluang - harga real-time" />
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.hideInMobile)}>
                <PageLink className={usStockTableStyles.link} href={item.href}>
                  <span className={usStockTableStyles.textBody2}>{item.textBody22}</span>
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.hideInMobile)}>
                <PageLink className={usStockTableStyles.link} href={item.href}>
                  <PageImage className={usStockTableStyles.sparklineImage} file={item.image2} width={40} height={40} alt="Grafik pasar live di Pluang - harga real-time" />
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.tableCellRight, usStockTableStyles.showInMobile)}>
                <PageLink className={usStockTableStyles.link} href={item.href}>
                  <div className={usStockTableStyles.priceWrapper}>
                    <span className={usStockTableStyles.priceText}>{item.textBody22}</span>
                    <span className={usStockTableStyles.percentageText} style={{ color: item.color }}>{item.percentageText}</span>
                  </div>
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.hideInMobile)}>
                <PageLink className={usStockTableStyles.link} href={item.href}>
                  <span className={usStockTableStyles.textBody2} style={{ color: item.color }}>{item.percentageText}</span>
                </PageLink>
              </div>
              <div className={cn(usStockTableStyles.tableCell, usStockTableStyles.buttonCell, usStockTableStyles.hideInMobile)}>
                <PageLink className={usStockTableStyles.link} href={item.href}>
                  <button className={cn(customButtonStyles.button, usStockTableStyles.tableButton)} type="button">Beli</button>
                </PageLink>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={usStockTableStyles.seeAllWrapper}>
        <PageLink href="/explore/us-market/stocks">
          <button className={cn(customButtonStyles.button, usStockTableStyles.seeAllButton)} type="button">Lihat Semua Aset</button>
        </PageLink>
      </div>
    </div>
  );
}
