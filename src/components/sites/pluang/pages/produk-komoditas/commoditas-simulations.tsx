"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { SelectArrowIcon } from "../../shared/page-icons";
import { OptionList } from "../../shared/option-list";
import { SimulationChart, type SimulationPoint } from "../../shared/simulation-chart";
import customSelectStyles from "./custom-select.module.css";
import styles from "./commoditas-simulations.module.css";

const MOVES = [1, 2.5, 5, 7.5, 10];
const LEVERAGE = 100;
const MARGIN = 45;

const number = new Intl.NumberFormat("id-ID");

export function CommoditasSimulations() {
  const [long, setLong] = useState(true);
  const [move, setMove] = useState(0);
  const percent = MOVES[move];
  const profit = (MARGIN * LEVERAGE * percent) / 100;
  const position = long ? "long" : "short";
  const sign = long ? "+" : "-";
  const points: SimulationPoint[] = [0, ...MOVES].map((value) => ({
    gain: (MARGIN * LEVERAGE * value) / 100,
  }));

  return (
    <div className={styles.containerSimulation}>
      <h2 className={styles.simulationTitle}>Simulator Trading Komoditas</h2>
      <div className={styles.optionsButton}>
        {[true, false].map((side) => (
          <button
            key={String(side)}
            className={cn(styles.button, side === long ? styles.buttonContained : styles.buttonOutlined)}
            type="button"
            aria-pressed={side === long}
            onClick={() => setLong(side)}
          >
            Posisi {side ? "Long" : "Short"}
          </button>
        ))}
      </div>
      <div>
        <div className={styles.imagineContent}>
          <div className={styles.letsImagineTitle}>COBA BAYANGKAN</div>
          <span className={styles.imagineDescription}>Harga XAUUSD saat ini adalah $4.500,00. Dengan leverage 100x, kamu bisa membuka posisi {position} sebesar 1 lot—senilai $4.500,00—hanya dengan margin sebesar $45,00.</span>
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.simulationBox}>
          <div className={styles.whiteTextSpacing}>Jika harga aset {long ? "naik" : "turun"} sebesar</div>
          <div className={cn(customSelectStyles.selectOptions, styles.selectOptions)}>
            <OptionList
              label="Persentase"
              options={MOVES.map((value) => `${sign}${value}%`)}
              selected={move}
              onSelect={setMove}
              className={customSelectStyles.formControl}
              triggerClassName={(open) => cn(customSelectStyles.selectWrapper, open && customSelectStyles.selectFocused)}
              trigger={(open) => (
                <>
                  <span className={customSelectStyles.selectLabel}>Persentase</span>
                  <div className={customSelectStyles.selectValue}>{`${sign}${percent}%`}</div>
                  <span className={cn(customSelectStyles.selectArrow, open && customSelectStyles.selectArrowOpen)}>
                    <SelectArrowIcon style={{ display: "block" }} />
                  </span>
                </>
              )}
              menuClassName={customSelectStyles.selectMenu}
              optionClassName={(selected) => cn(customSelectStyles.menuItem, selected && customSelectStyles.menuItemSelected)}
            />
          </div>
          <div className={styles.graphValueField}>
            <div className={cn(styles.whiteTextSpacing, styles.marginBottomSmall)}>Estimasi profit kamu adalah sebesar:</div>
            <div className={styles.valueContainer}>
              <span className={styles.usdtValue}>+${number.format(profit)}</span>
              <span className={styles.usdtSpotValue}>dari trading Komoditas dengan leverage 100x</span>
            </div>
          </div>
          <div className={styles.pnlBreakdown}>
            <div className={styles.pnlTitle}>{"Detail P&L"}</div>
            <div className={styles.pnlRow}>
              <span className={styles.pnlLabel}>{"P&L % dari Eksposur"}</span>
              <span className={cn(styles.pnlValue, styles.pnlPositive)}>+{number.format(percent)}%</span>
            </div>
            <div className={styles.pnlRow}>
              <span className={styles.pnlLabel}>Return pada Margin</span>
              <span className={cn(styles.pnlValue, styles.pnlPositive)}>+{number.format(percent * LEVERAGE)}%</span>
            </div>
          </div>
        </div>
        <div className={styles.graphSection}>
          <div className={styles.graphHeader}>
            <div className={styles.optionsIndicator}>
              <div className={styles.futuresPosition}>{"Profit & Loss"}</div>
            </div>
          </div>
          <div className={styles.simulationGraph}>
            <SimulationChart
              points={points}
              selected={move}
              tooltip={(point) => (
                <>
                  <strong>Komoditas {"P&L"}: ${point.gain}</strong>
                </>
              )}
            />
          </div>
          <div className={styles.simulationRadio}>
            <div className={styles.radioGroup}>
              {MOVES.map((value, index) => (
                <div key={value} className={styles.radioBox}>
                  <label className={styles.radioLabel}>
                    <input
                      className={styles.radioInput}
                      type="radio"
                      name="commodityMove"
                      aria-label={`${long ? "+" : "-"}${value}%`}
                      checked={index === move}
                      onChange={() => setMove(index)}
                    />
                    <span className={styles.radioCustom} />
                  </label>
                  <div className={styles.radioText}>{`${long ? "+" : "-"}${value}%`}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.graphNotes}>
        <div className={styles.descriptionNote}>
          {"Disclaimer: Trading Komoditas futures memiliki risiko profit atau rugi yang tinggi dan tidak dijamin oleh Pluang atau PT PG Berjangka. Baca "}
          <PageLink href="/tnc/commodities-trading-rules">{"Peraturan Perdagangan "}</PageLink>
          produk kami.
        </div>
      </div>
    </div>
  );
}
