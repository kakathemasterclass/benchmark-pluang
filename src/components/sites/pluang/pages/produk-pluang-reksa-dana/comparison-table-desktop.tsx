"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { QrDownloadButton } from "../../shared/qr-download";
import { DEFAULT_FUNDS, formatAum, formatMinimum, formatPercent } from "./fund-format";
import { FundSelect } from "./fund-select";
import { FUNDS, type Fund } from "./funds-data";
import styles from "./comparison-table-desk-top.module.css";

const LABELS = ["Keuntungan Bulanan", "Asset Under Management", "Tingkat Risiko", "Manajer Investasi", "Bank Kustodian", "Min. Pembelian", "Alokasi Aset"];

function Row({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={styles.tableRow}>
      <div className={cn(styles.tableCell, className)}>{children}</div>
    </div>
  );
}

interface FundColumnProps {
  fund: Fund;
  options: Fund[];
  onSelect: (fund: Fund) => void;
  onRemove: () => void;
}

function FundColumn({ fund, options, onSelect, onRemove }: FundColumnProps) {
  return (
    <div className={cn(styles.item, styles.itemMd4)}>
      <div className={cn(styles.table, styles.tableBorder)}>
        <div className={styles.tableHead}>
          <Row className={styles.tableCellPadding}>
            <div className={styles.selectHeader}>
              <FundSelect fund={fund} options={options} onSelect={onSelect} onRemove={onRemove} />
            </div>
          </Row>
        </div>
        <div className={styles.tableBody}>
          <Row>
            <span className={cn(styles.caption, styles.captionEllipsis, styles.captionEllipsisMd)}>{formatPercent(fund.monthlyReturn)} <sup>*</sup></span>
          </Row>
          <Row><span className={styles.caption}>{formatAum(fund)}</span></Row>
          <Row><span className={styles.caption}>{fund.risk}</span></Row>
          <Row className={styles.rowHeight57}>
            <span className={cn(styles.caption, styles.captionEllipsis, styles.captionManager, styles.captionManagerMd)}>{fund.manager}</span>
          </Row>
          <Row><span className={styles.caption}>{fund.custodian}</span></Row>
          <Row><span className={styles.caption}>{formatMinimum(fund)}</span></Row>
          <Row className={styles.rowHeight93}>
            {fund.allocation.map((item) => (
              <div key={item.name} className={styles.assetAllocationContainer}>
                <div className={styles.assetAllocationItem}><span className={styles.caption}>{item.name}</span></div>
                <div className={styles.assetAllocationItem}><span className={styles.caption}>{formatPercent(item.percentage)}</span></div>
              </div>
            ))}
          </Row>
          <Row>
            <div className={styles.actionContainer}>
              <QrDownloadButton className={cn(styles.button, styles.buttonPrimary, styles.buttonFullWidth)}>Beli</QrDownloadButton>
            </div>
          </Row>
        </div>
      </div>
    </div>
  );
}

/** Up to three funds side by side; a removed column turns back into the add button. */
export function ComparisonTableDesktop() {
  const [columns, setColumns] = useState(DEFAULT_FUNDS.map((fund, index) => ({ fund, shown: index < 2 })));

  const update = (index: number, change: Partial<(typeof columns)[number]>) =>
    setColumns(columns.map((column, position) => (position === index ? { ...column, ...change } : column)));

  return (
    <div className={styles.container}>
      <div className={cn(styles.item, styles.itemMd25)}>
        <div className={styles.table}>
          <div className={styles.tableHead}>
            <Row><div className={styles.headerCell} /></Row>
          </div>
          <div className={styles.tableBody}>
            {LABELS.map((label, index) => (
              <div key={label} className={cn(styles.tableRow, index === LABELS.length - 1 && styles.rowHeight93)}>
                <div className={styles.tableCell}><span className={cn(styles.caption, styles.captionSecondary)}>{label}</span></div>
              </div>
            ))}
            <Row />
          </div>
        </div>
      </div>
      <div className={cn(styles.item, styles.itemMd95, styles.itemXs12)}>
        <div className={styles.container}>
          {columns.map(({ fund, shown }, index) =>
            shown ? (
              <FundColumn
                key={index}
                fund={fund}
                options={FUNDS.filter((option) => columns.every((column, position) => position === index || column.fund.id !== option.id))}
                onSelect={(next) => update(index, { fund: next })}
                onRemove={() => update(index, { shown: false })}
              />
            ) : (
              <div key={index} className={cn(styles.item, styles.itemMd4)}>
                <button className={styles.buttonAddMore} type="button" onClick={() => update(index, { shown: true })}>
                  <PageImage className={styles.buttonIcon} file="addIcon.webp" width={16} height={16} alt="" />
                  <span>Tambahkan Reksa Dana</span>
                </button>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
