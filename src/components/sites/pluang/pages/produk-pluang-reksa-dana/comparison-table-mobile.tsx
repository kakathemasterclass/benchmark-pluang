"use client";

import { useState, type ReactNode } from "react";
import { Modal } from "../../shared/modal";
import { PageImage } from "../../shared/page-image";
import { QrDownloadButton } from "../../shared/qr-download";
import { DEFAULT_FUNDS, formatAum, formatMinimum, formatPercent } from "./fund-format";
import { FUNDS, type Fund } from "./funds-data";
import { ArrowIcon } from "./icons";
import styles from "./comparison-table-mobile.module.css";

const ROWS: { label: string; value: (fund: Fund) => ReactNode }[] = [
  { label: "Keuntungan Bulanan", value: (fund) => <>{formatPercent(fund.monthlyReturn)} <sup>*</sup></> },
  { label: "Asset Under Management", value: formatAum },
  { label: "Tingkat Risiko", value: (fund) => fund.risk },
  { label: "Manajer Investasi", value: (fund) => fund.manager },
  { label: "Bank Kustodian", value: (fund) => fund.custodian },
  { label: "Min. Pembelian", value: formatMinimum },
];

function Allocation({ fund }: { fund: Fund }) {
  return fund.allocation.map((item) => (
    <div key={item.name} className={styles.assetAllocationItem}>
      <span className={styles.assetAllocationName}>{item.name}</span>
      <span className={styles.assetAllocationPercentage}>{formatPercent(item.percentage)}</span>
    </div>
  ));
}

/** Two funds side by side; each one is picked in a sheet. */
export function ComparisonTableMobile() {
  const [funds, setFunds] = useState([DEFAULT_FUNDS[0], DEFAULT_FUNDS[1]]);
  const [picking, setPicking] = useState<0 | 1 | null>(null);
  const [first, second] = funds;

  function pick(fund: Fund) {
    setFunds(funds.map((current, index) => (index === picking ? fund : current)));
    setPicking(null);
  }

  return (
    <div className={styles.tableContainer}>
      <div className={styles.gridContainer}>
        <table className={styles.table}>
          <thead className={styles.tableHead}>
            <tr className={styles.tableRow}>
              {funds.map((fund, index) => (
                <th key={index} className={styles.tableCellHeader}>
                  <div
                    className={styles.fundSelector}
                    role="button"
                    tabIndex={0}
                    aria-haspopup="dialog"
                    aria-label={`Ganti ${fund.name}`}
                    onClick={() => setPicking(index === 0 ? 0 : 1)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return;
                      event.preventDefault();
                      setPicking(index === 0 ? 0 : 1);
                    }}
                  >
                    <div className={styles.fundHeader}>
                      <div className={styles.fundHeaderContent}>
                        <PageImage className={styles.fundImage} file={fund.icon} width={40} height={40} alt="" />
                        <div className={styles.fundDetails}>
                          <span className={styles.fundName}>{fund.name}</span>
                          <span className={styles.fundPrice}>{formatMinimum(fund)}/unit</span>
                        </div>
                      </div>
                      <div className={styles.arrowIconContainer}><ArrowIcon style={{ display: "block" }} /></div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.tableBody}>
            {ROWS.map((row) => (
              <tr key={row.label} className={styles.tableRowBorder}>
                <td className={styles.tableCellBody}>
                  <span className={styles.rowLabel}>{row.label}</span>
                  <span className={styles.rowValueParagraph}>{row.value(first)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.rowValue}>{row.value(second)}</span>
                </td>
              </tr>
            ))}
            <tr className={styles.tableRowBorder}>
              <td className={styles.tableCellBody}>
                <span className={styles.rowLabel}>Alokasi Aset</span>
                <Allocation fund={first} />
              </td>
              <td className={styles.tableCell}>
                <Allocation fund={second} />
              </td>
            </tr>
            <tr className={styles.tableRow}>
              {[styles.tableCellBodyPadded, styles.tableCellBodyPaddedRight].map((cell) => (
                <td key={cell} className={cell}>
                  <div className={styles.buttonContainer}>
                    <QrDownloadButton className={styles.buyButton}>Beli</QrDownloadButton>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Modal open={picking !== null} onClose={() => setPicking(null)} label="Pilih aset">
        <div className={styles.modalTitle}>Pilih aset</div>
        <div className={styles.modalSection}>
          {FUNDS.filter((fund) => fund.id !== funds[picking === 0 ? 1 : 0].id).map((fund) => (
            <div key={fund.id} className={styles.radioItem}>
              <label className={styles.radioLabel}>
                <div className={styles.radioLabelContent}>
                  <PageImage className={styles.optionImage} file={fund.icon} width={40} height={40} alt="" />
                  <span className={styles.optionName}>{fund.name}</span>
                </div>
                <input className={styles.radioInput} type="radio" name="fund" checked={picking !== null && funds[picking].id === fund.id} onChange={() => pick(fund)} />
              </label>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
