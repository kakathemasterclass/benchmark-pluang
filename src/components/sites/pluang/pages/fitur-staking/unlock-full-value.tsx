import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./unlock-full-value.module.css";

const CELL_METRICS: { className?: string; cellMetric: ReactNode }[] = [
  {
    cellMetric: <><span className={styles.headerLine}>Rata-Rata Pertumbuhan</span><span className={styles.headerLine}>Harga Tahunan*</span></>,
  },
  {
    cellMetric: <><span className={styles.headerLine}>Reward Staking</span><span className={styles.headerPluangPlus}>(Pluang+)</span></>,
  },
  { className: styles.cellTotalHeader, cellMetric: "Total Pertumbuhan" },
];

const GROWTH_TABLE_ROWS = [
  {
    image: "ethIcon.webp",
    alt: "Ethereum",
    assetSymbol: "ETH",
    cellMetric: "+91,60%",
    cellStakingReward: "+2,00%",
    cellTotalGrowth: "+93,60%",
  },
  {
    image: "solIcon.webp",
    alt: "Solana",
    assetSymbol: "SOL",
    cellMetric: "+134,40%",
    cellStakingReward: "+4,50%",
    cellTotalGrowth: "+138,90%",
  },
  {
    image: "atomIcon.webp",
    alt: "Cosmos",
    assetSymbol: "ATOM",
    cellMetric: "+49,00%",
    cellStakingReward: "+11,30%",
    cellTotalGrowth: "+60,30%",
  },
];

const GROWTH_CARDS = [
  {
    image: "ethIcon.webp",
    alt: "Ethereum",
    assetSymbol: "ETH",
    metricValue: "+91,60%",
    metricValueHighlight: "+2,00%",
    metricValueTotal: "+93,60%",
  },
  {
    image: "solIcon.webp",
    alt: "Solana",
    assetSymbol: "SOL",
    metricValue: "+134,40%",
    metricValueHighlight: "+4,50%",
    metricValueTotal: "+138,90%",
  },
  {
    image: "atomIcon.webp",
    alt: "Cosmos",
    assetSymbol: "ATOM",
    metricValue: "+49,00%",
    metricValueHighlight: "+11,30%",
    metricValueTotal: "+60,30%",
  },
];

export function UnlockFullValue() {
  return (
    <div className={styles.sectionContainer}>
      <div className="body-container">
        <div className={styles.sectionWrapper}>
          <div className={styles.leftColumn}>
            <div className={styles.contentWrapper}>
              <div className={styles.title}>Maksimalkan potensi aset crypto kamu</div>
              <div className={styles.description}>Saat asetmu bertumbuh dan menghasilkan reward sekaligus, portofoliomu berpeluang berkembang lebih cepat.</div>
            </div>
          </div>
          <div className={styles.rightColumn}>
            <div className={styles.contentCard}>
              <div className={styles.growthTableDesktop} role="table" aria-label="Perbandingan pertumbuhan crypto">
                <div className={styles.growthTableHeader} role="rowgroup">
                  <div className={styles.growthTableRow} role="row">
                    <div className={styles.cellName} role="columnheader">Nama</div>
                    {CELL_METRICS.map((item, index) => (
                      <div key={index} className={cn(styles.cellMetric, item.className)} role="columnheader">{item.cellMetric}</div>
                    ))}
                  </div>
                </div>
                <div className={styles.growthTableBody} role="rowgroup">
                  {GROWTH_TABLE_ROWS.map((item, index) => (
                    <div key={index} className={styles.growthTableRow} role="row">
                      <div className={styles.cellName} role="cell">
                        <PageImage file={item.image} width={40} height={40} alt={item.alt} />
                        <div className={styles.assetInfo}>
                          <span className={styles.assetSymbol}>{item.assetSymbol}</span>
                          <span className={styles.assetName}>{item.alt}</span>
                        </div>
                      </div>
                      <div className={styles.cellMetric} role="cell">{item.cellMetric}</div>
                      <div className={cn(styles.cellMetric, styles.cellStakingReward)} role="cell">{item.cellStakingReward}</div>
                      <div className={cn(styles.cellMetric, styles.cellTotalGrowth)} role="cell">{item.cellTotalGrowth}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.growthListMobile} aria-label="Perbandingan pertumbuhan crypto">
                {GROWTH_CARDS.map((item, index) => (
                  <div key={index} className={styles.growthCard}>
                    <div className={styles.growthCardHeader}>
                      <PageImage file={item.image} width={40} height={40} alt={item.alt} />
                      <div className={styles.assetInfo}>
                        <span className={styles.assetSymbol}>{item.assetSymbol}</span>
                        <span className={styles.assetName}>{item.alt}</span>
                      </div>
                    </div>
                    <div className={styles.metricRow}>
                      <span className={styles.metricLabel}>Rata-Rata Pertumbuhan Harga Tahunan</span>
                      <span className={styles.metricValue}>{item.metricValue}</span>
                    </div>
                    <div className={styles.metricRow}>
                      <span className={styles.metricLabel}>
                        {"Reward Staking "}
                        <span className={styles.metricLabelHighlight}>(Pluang+)</span>
                      </span>
                      <span className={styles.metricValueHighlight}>{item.metricValueHighlight}</span>
                    </div>
                    <div className={styles.metricRow}>
                      <span className={styles.metricLabelTotal}>Total Pertumbuhan</span>
                      <span className={styles.metricValueTotal}>{item.metricValueTotal}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.tableFooter}>
                *Rata-rata pertumbuhan harga tahunan berdasarkan rata-rata perubahan harga tahunan dalam 5 tahun terakhir.
                <br />
                Data berdasarkan analisis tim Pluang per Juli 2025.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
