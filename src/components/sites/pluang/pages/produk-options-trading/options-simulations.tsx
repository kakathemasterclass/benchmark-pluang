"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { OptionList } from "../../shared/option-list";
import { SimulationChart } from "../../shared/simulation-chart";
import { CustomSelectArrowIcon } from "./icons";
import { OPTION_STOCKS } from "./options-simulation-data";
import styles from "./options-simulations.module.css";

const MOVES = ["2.5%", "5%", "10%", "15%", "20%"];
const AXIS = ["0", "2", "5", "10", "15", "20"];

export function OptionsSimulations() {
  const [stockIndex, setStockIndex] = useState(0);
  const [rising, setRising] = useState(true);
  const [move, setMove] = useState(0);
  const { symbol, price, ...sides } = OPTION_STOCKS[stockIndex];
  const { premium, points } = rising ? sides.call : sides.put;
  const { gain, spot = 0 } = points[move + 1];
  const contract = rising ? "call" : "put";
  const sign = rising ? "+" : "-";

  return (
    <div className={styles.gridItem}>
      <div className={styles.container}>
        <div className={styles.gridItem}>
          <div className={styles.title}>Simulasi Keuntungan Options vs Saham</div>
        </div>
        <div className={styles.stockButtons}>
          {OPTION_STOCKS.map((stock, index) => (
            <button
              key={stock.symbol}
              className={cn(styles.stockButton, index === stockIndex && styles.active)}
              type="button"
              aria-pressed={index === stockIndex}
              onClick={() => setStockIndex(index)}
            >
              <PageImage file={stock.icon} width={32} height={32} alt={`${stock.symbol} icon`} />
              {stock.symbol}
            </button>
          ))}
        </div>
        <div className={styles.gridItem}>
          <div className={styles.mainHeading}>
            {`Menurut saya, harga ${symbol} akan `}
            <span className={rising ? styles.headingHighlightUp : styles.headingHighlightDown}>{rising ? "naik" : "turun"}</span>
            {", maka saya membeli "}
            <span className={styles.headingHighlightWhite}>{contract} option</span>
          </div>
          <div className={styles.optionButtons}>
            {[true, false].map((up) => (
              <button
                key={String(up)}
                className={cn(styles.optionButton, up === rising && styles.active)}
                type="button"
                aria-label={up ? "Harga naik" : "Harga turun"}
                aria-pressed={up === rising}
                onClick={() => setRising(up)}
              >
                <PageImage file={up ? "arrowUpFill.webp" : "arrowDownFill.webp"} width={75} height={75} />
              </button>
            ))}
          </div>
          <div className={styles.imagineContent}>
            <div className={styles.imagineLabel}>coba bayangkan</div>
            <div className={styles.imagineDescription}>
              {`Harga ${symbol} saat ini adalah $${price}, dan kamu memiliki $${premium} untuk diinvestasikan. Kamu memiliki pilihan antara options dan spot trading. Jika kamu memilih options, kamu akan membeli kontrak ${contract} seharga $${premium}. Jika kamu memilih spot, kamu akan menginvestasikan $${premium} tersebut dalam saham ${symbol}.`}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.containerSimulation}>
        <div className={styles.simulationBox}>
          <div className={styles.simulationGrid}>
            <div className={styles.simulationLeft}>
              <div className={styles.stockDirectionText}>Jika harga saham {rising ? "naik" : "turun"} sebesar</div>
              <div className={styles.selectWrapper}>
                <div className={styles.selectControl}>
                  <label className={styles.selectLabel}>Persentase</label>
                  <OptionList
                    label="Persentase"
                    options={MOVES.map((value) => sign + value)}
                    selected={move}
                    onSelect={setMove}
                    className={styles.customSelect}
                    triggerClassName={() => styles.customSelectTrigger}
                    trigger={(open) => (
                      <>
                        <span>{sign + MOVES[move]}</span>
                        <div className={cn(styles.customSelectArrow, open && styles.open)}><CustomSelectArrowIcon /></div>
                      </>
                    )}
                    menuClassName={styles.customSelectOptions}
                    optionClassName={(selected) => cn(styles.customSelectOption, selected && styles.selected)}
                  />
                </div>
              </div>
              <div className={styles.gainSection}>
                <div className={styles.gainLabel}>Kamu akan mendapat profit sebesar:</div>
                <div className={styles.gainValueWrapper}>
                  <div className={styles.gainValue}>+${gain}</div>
                  <span className={styles.gainSuffix}>dalam kontrak options</span>
                </div>
                <div className={styles.vsText}>vs hanya {spot < 0 ? "-" : ""}${Math.abs(spot).toFixed(2)} dalam saham acuan</div>
              </div>
              <div className={styles.stockDownText}>Namun apabila harga saham turun, kerugian maksimum kamu terbatas pada premium (jumlah yang kamu bayar untuk membeli kontrak options).</div>
            </div>
            <div className={styles.simulationRight}>
              <div className={styles.graphWrapper}>
                <div className={styles.optionsIndicator}>
                  <div className={styles.assetIndicatorBox}>Harga {symbol} 7 hari kemudian</div>
                  <div className={styles.optionHintsBox}>
                    <div className={styles.optionHint} />
                    <div className={styles.optionHintText}>Options Trading</div>
                  </div>
                  <div className={styles.optionHintsBox}>
                    <div className={cn(styles.optionHint, styles.spotTrade)} />
                    <div className={styles.optionHintText}>Spot Trading</div>
                  </div>
                </div>
                <div className={styles.profitAxisLabel}>{"Laba & Rugi"}</div>
              </div>
              <div className={styles.simulationGraph}>
                <SimulationChart
                  points={points}
                  selected={move}
                  xLabels={AXIS}
                  tooltip={(point) => (
                    <>
                      <strong>Options Contract {"P&L"}: ${point.gain}</strong>
                      <div>Stock {"P&L"}: ${point.spot}</div>
                    </>
                  )}
                />
              </div>
              <div className={styles.simulationRadio}>
                <div className={styles.lineArrowWrapper}>
                  <div>
                    <div className={styles.lineArrow} />
                    <div className={styles.arrowRight} />
                  </div>
                  <div className={styles.changeLabel}>% Perubahan {symbol}</div>
                </div>
                <div className={styles.radioGroup}>
                  {MOVES.map((value, index) => (
                    <div key={value} className={styles.radioBox}>
                      <label className={styles.radioLabel}>
                        <input
                          className={styles.radioInput}
                          type="radio"
                          name="optionsMove"
                          aria-label={sign + value}
                          checked={index === move}
                          onChange={() => setMove(index)}
                        />
                      </label>
                      <div className={styles.radioText}>{rising ? `+${value}` : `- ${value}`}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
