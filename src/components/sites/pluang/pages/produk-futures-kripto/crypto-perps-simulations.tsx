"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { SelectArrowIcon } from "../../shared/page-icons";
import { OptionList } from "../../shared/option-list";
import { SimulationChart, type SimulationPoint } from "../../shared/simulation-chart";
import customSelectStyles from "./custom-select.module.css";
import styles from "./crypto-perps-simulations.module.css";

const MOVES = [2.5, 5, 10, 15, 20];
const LEVERAGE = 25;
const MARGIN = 100;

export function CryptoPerpsSimulations() {
  const [long, setLong] = useState(true);
  const [move, setMove] = useState(0);
  const percent = MOVES[move];
  const profit = (MARGIN * LEVERAGE * percent) / 100;
  const position = long ? "long" : "short";
  const points: SimulationPoint[] = [0, ...MOVES].map((value) => ({
    gain: (MARGIN * LEVERAGE * value) / 100,
    spot: ((long ? MARGIN : -MARGIN) * value) / 100,
  }));

  return (
    <div className={styles.containerSimulation}>
      <div className={styles.simulationTitle}>Simulasi Keuntungan Crypto Futures vs Crypto Spot</div>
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
          <div className={styles.letsImagineTitle}>coba bayangkan</div>
          <span className={styles.imagineDescription}>Harga BTC saat ini adalah 103.800 USDT, dan kamu memiliki 100 USDT untuk diinvestasikan. Kamu memiliki pilihan antara trading Crypto Futures dan crypto spot. Dengan 25x Leverage pada Crypto Futures, kamu dapat memegang posisi BTCUSDT-PERP senilai 2.500 USDT, sementara dengan crypto spot, kamu hanya bisa membeli BTC senilai 100 USDT. Kamu pun memutuskan untuk membuka posisi {position} di Crypto Futures.</span>
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.simulationBox}>
          <div className={styles.whiteTextSpacing}>Jika harga crypto {long ? "naik" : "turun"} sebesar</div>
          <div className={cn(customSelectStyles.selectOptions, styles.selectOptions)}>
            <OptionList
              label="Persentase"
              options={MOVES.map((value) => `${value}%`)}
              selected={move}
              onSelect={setMove}
              className={customSelectStyles.formControl}
              triggerClassName={(open) => cn(customSelectStyles.selectWrapper, open && customSelectStyles.selectFocused)}
              trigger={(open) => (
                <>
                  <span className={customSelectStyles.selectLabel}>Persentase</span>
                  <div className={customSelectStyles.selectValue}>{`${percent}%`}</div>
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
            <div className={cn(styles.whiteTextSpacing, styles.marginBottomSmall)}>Kamu akan mendapat profit sebesar:</div>
            <div className={styles.valueContainer}>
              <span className={styles.usdtValue}>+₮{profit}</span>
              <span className={styles.usdtSpotValue}>dari trading Crypto Futures dengan 25x leverage</span>
            </div>
          </div>
          <div className={cn(styles.greyText, styles.paddingRightMedium)}>vs hanya ₮2.50 dari trading Spot</div>
        </div>
        <div className={styles.graphSection}>
          <div className={styles.graphHeader}>
            <div className={styles.optionsIndicator}>
              <div className={styles.futuresPosition}>{"Laba & Rugi"}</div>
              <div className={styles.hintsWrapper}>
                <div className={styles.optionHintsBox}>
                  <div className={styles.optionHints} />
                  <div className={styles.optionText}>Trading Crypto Futures</div>
                </div>
                <div className={styles.optionHintsBox}>
                  <div className={cn(styles.optionHints, styles.spotTrade)} />
                  <div className={styles.optionText}>Trading Spot</div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.simulationGraph}>
            <SimulationChart
              points={points}
              selected={move}
              tooltip={(point) => (
                <>
                  <strong>Crypto Futures {"P&L"}: ${point.gain}</strong>
                  <div>Crypto Spot {"P&L"}: ${point.spot}</div>
                </>
              )}
            />
          </div>
          <div className={styles.simulationRadio}>
            <div className={styles.positionRelative}>
              <div className={styles.positionRelative}>
                <div className={styles.lineArrow} />
                <div className={styles.arrowRight} />
              </div>
              <div className={styles.positionValue}><span>% Perubahan BTC</span></div>
            </div>
            <div className={styles.radioGroup}>
              {MOVES.map((value, index) => (
                <div key={value} className={styles.radioBox}>
                  <label className={styles.radioLabel}>
                    <input
                      className={styles.radioInput}
                      type="radio"
                      name="futuresMove"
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
          {"Disclaimer: Crypto Futures memiliki risiko yang tinggi dan mungkin tidak cocok untuk semua trader. Para trader harus mempertimbangkan dengan hati-hati tujuan trading dan potensi risikonya sebelum memulai trading, karena Pluang tidak menjamin hasil yang menguntungkan. Baca "}
          <PageLink href="/tnc/perpetual-futures-trading-rules">Peraturan Perdagangan</PageLink>
          {" produk kami."}
        </div>
      </div>
    </div>
  );
}
