import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./available-market.module.css";

const STOCK_INFOS = [
  {
    href: "/asset/usstock/AAPL/10003",
    image: "aapl.svg",
    alt: "AAPL",
    stockName: "Apple Inc",
    a: "$338,82",
    a2: "-0,34%",
    span: " $338,82",
    negative: " -0,34%",
  },
  {
    href: "/asset/usstock/GOOG/10006",
    image: "goog.svg",
    alt: "GOOG",
    stockName: "Google Inc",
    a: "$275,60",
    a2: "-1,00%",
    span: " $275,60",
    negative: " -1,00%",
  },
  {
    href: "/asset/usstock/GOOGL/10787",
    image: "googl.svg",
    alt: "GOOGL",
    stockName: "Alphabet Inc Class A",
    a: "$279,13",
    a2: "-1,04%",
    span: " $279,13",
    negative: " -1,04%",
  },
  {
    href: "/asset/usstock/MSFT/10004",
    image: "msft.svg",
    alt: "MSFT",
    stockName: "Microsoft",
    a: "$460,34",
    a2: "-0,40%",
    span: " $460,34",
    negative: " -0,40%",
  },
  {
    href: "/asset/usstock/NVDA/10058",
    image: "nvda.svg",
    alt: "NVDA",
    stockName: "Nvidia Corp",
    a: "$135,80",
    a2: "-0,56%",
    span: " $135,80",
    negative: " -0,56%",
  },
];

export function AvailableMarket() {
  return (
    <div className={styles.marketSection}>
      <div className={styles.container}>
        <div className={styles.leftWrapper}>
          <div className={styles.floatingIcon}>
            <PageImage className={styles.applIcon} file="blurAppl.webp" width={135} height={135} alt="floating-icon-0" />
            <PageImage className={styles.googIcon} file="blurGoog.webp" width={135} height={135} alt="floating-icon-1" />
            <PageImage className={styles.msftIcon} file="blurMsft.webp" width={135} height={135} alt="floating-icon-2" />
          </div>
          <div className={styles.title}>{"650+ Saham & ETF"}</div>
          <div className={styles.description}>{"tersedia untuk "}<span>24-Hour</span>{" Market"}</div>
        </div>
        <div className={styles.rightWrapper}>
          <table className={styles.stockTable}>
            <thead>
              <tr>
                <th>Nama</th>
                <th className={styles.desktopView}><span>Harga</span></th>
                <th className={styles.desktopView}><span>Perubahan 24h</span></th>
                <th><span className={styles.mobileView}>Harga</span></th>
              </tr>
            </thead>
            <tbody>
              {STOCK_INFOS.map((item, index) => (
                <tr key={index}>
                  <td>
                    <PageLink href={item.href}>
                      <span className={styles.stockInfo}>
                        <PageImage file={item.image} width={40} height={40} alt={item.alt} />
                        <span>
                          <div>{item.alt}</div>
                          <div className={styles.stockName}>{item.stockName}</div>
                        </span>
                      </span>
                    </PageLink>
                  </td>
                  <td className={styles.desktopView}>
                    <span>
                      <PageLink href={item.href}>{item.a}</PageLink>
                    </span>
                  </td>
                  <td className={cn(styles.changeValue, styles.desktopView, styles.negative)}>
                    <span className={styles.desktopView}>
                      <PageLink href={item.href}>{item.a2}</PageLink>
                    </span>
                  </td>
                  <td>
                    <span className={cn(styles.desktopView, styles.buyBtn)}>
                      <PageLink href={item.href}>Beli</PageLink>
                    </span>
                    <div className={cn(styles.mobileView, styles.columnList)}>
                      <PageLink href={item.href}>
                        <span>{item.span}</span>
                        <span className={cn(styles.changeValue, styles.negative)}>{item.negative}</span>
                      </PageLink>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.viewAll}>
            <PageLink href="/explore/us-market/stocks">Lihat Semua Aset</PageLink>
          </div>
        </div>
      </div>
    </div>
  );
}
