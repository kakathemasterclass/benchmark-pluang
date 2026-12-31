"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { monotonePath } from "./monotone-path";
import { useMedia } from "./use-media";
import { useWidth } from "./use-width";

export interface YieldSimulationConfig {
  title: string;
  fieldLabel: string;
  currency: string;
  initial: string;
  /** Allows a decimal comma in the amount. */
  decimals: boolean;
  lead: string;
  chartLabel: string;
  yearsLabel: string;
  pillLabel: string;
  /** Reward after each of the five years. */
  rewards: (amount: number) => number[];
  /** Height of a reward relative to the fifth year. */
  ease: (ratio: number) => number;
  ticks: (amount: number, rewards: number[]) => number[];
  result: (reward: number) => string;
  note: (years: number) => string;
  /** Full and shortened amounts for the chart. */
  format: (value: number) => string;
  short: (value: number) => string;
  /** Space right of the plot: [desktop, mobile]. */
  gutter: [number, number];
  tickOffset: number;
  /** The USDT chart is a filled area without labels on phones. */
  filledOnMobile: boolean;
}

interface YieldSimulationProps {
  config: YieldSimulationConfig;
  styles: Record<string, string>;
  footnotes: ReactNode;
}

const MAX_AMOUNT = 100_000_000;
const DESKTOP_X = [1, 2, 3, 4, 5].map((year) => year / 5);
/** Phones drop the fourth year and spread out the rest. */
const MOBILE_X = [1 / 13, 5 / 13, 9 / 13, 0, 1];
/** The fifth year sits at this share of the plot height. */
const TOP_SHARE = 1 / 1.12;

const parse = (text: string) => Number(text.replace(/\./g, "").replace(",", ".")) || 0;

function clean(text: string, decimals: boolean) {
  const [whole, ...rest] = text.replace(/[^\d,]/g, "").split(",");
  if (!whole) return "";
  const amount = Math.min(Number(whole), MAX_AMOUNT);
  const fraction = decimals && rest.length && amount < MAX_AMOUNT ? `,${rest.join("").slice(0, 2)}` : "";
  return `${amount.toLocaleString("id-ID")}${fraction}`;
}

export function YieldSimulation({ config, styles, footnotes }: YieldSimulationProps) {
  const [text, setText] = useState(config.initial);
  const [active, setActive] = useState(0);
  const mobile = useMedia("(max-width: 900px)");
  const [box, width] = useWidth<HTMLDivElement>(810);

  const amount = parse(text);
  const rewards = config.rewards(amount);
  const reward = rewards[active];

  const left = mobile ? 0 : 48;
  const gutter = config.gutter[mobile ? 1 : 0];
  const height = mobile ? 220 : 300;
  const top = mobile ? 40 : 44;
  const plot = Math.max(width - left - gutter, 0);
  const shares = mobile ? MOBILE_X : DESKTOP_X;
  const filled = mobile && config.filledOnMobile;
  const x = (index: number) => left + plot * shares[index];
  const y = (value: number) => height - (amount ? config.ease(value / rewards[4]) : 0) * TOP_SHARE * (height - top);
  const shown = [0, 1, 2, 3, 4].filter((index) => !mobile || index !== 3);
  const line = monotonePath([[left, height], ...shown.map((index): [number, number] => [x(index), y(rewards[index])])]);
  const pillX = mobile && active === 0 ? x(0) - 8 : mobile && active === 4 ? x(4) - 200 : x(active) - 100;

  return (
    <section className={styles.section}>
      <div className={cn("body-container", styles.container)}>
        <div>
          <h2 className={styles.title}>{config.title}</h2>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{config.fieldLabel}</span>
            <input
              className={styles.fieldInput}
              type="text"
              inputMode={config.decimals ? "decimal" : "numeric"}
              value={text}
              onChange={(event) => setText(clean(event.target.value, config.decimals))}
            />
            <span className={styles.fieldSuffix}>{config.currency}</span>
          </label>
          <div className={styles.resultLead}>{config.lead}</div>
          <div className={styles.resultValue} aria-live="polite">{config.result(reward)}</div>
          <div className={styles.resultNote}>{config.note(active + 1)}</div>
        </div>
        <div className={styles.graph}>
          <div ref={box} role="img" aria-label={config.chartLabel} style={{ height, overflow: "hidden" }}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
              {amount > 0 &&
                config.ticks(amount, rewards).map((tick) => (
                  <text key={tick} x={left + plot + config.tickOffset} y={y(tick)} dy="0.355em" fill="#666">
                    {mobile ? config.short(tick) : config.format(tick)}
                  </text>
                ))}
              {filled && <path d={`${line}V${height}H${left}Z`} fill="#1b3a2b" />}
              <line x1={left} y1={height} x2={left + plot} y2={height} stroke="#6ee79b" strokeWidth={1.5} />
              <path d={line} stroke="#6ee79b" strokeWidth={2} fill="none" />
              {amount > 0 &&
                shown.map((index) => (
                  <g key={index}>
                    {filled && index === 4 && <line className={styles.edge} x1={x(4)} y1={y(rewards[4])} x2={x(4)} y2={height} />}
                    {(index === active || !filled) && (
                      <line
                        className={index === active ? styles.guide : styles.drop}
                        x1={x(index)}
                        y1={y(rewards[index])}
                        x2={x(index)}
                        y2={height}
                      />
                    )}
                    <circle className={filled ? styles.dotMobile : styles.dot} cx={x(index)} cy={y(rewards[index])} r={filled ? 4 : 5} />
                    {index !== active && !filled && (
                      <text className={styles.pointLabel} x={x(index)} y={y(rewards[index]) - 12} textAnchor={index === 4 ? "end" : "middle"}>
                        {config.short(rewards[index])}
                      </text>
                    )}
                  </g>
                ))}
              <foreignObject x={pillX} y={Math.max(y(reward) - 36, 0)} width={200} height={26}>
                <div className={cn(styles.pillBox, mobile && active === 0 && styles.pillBoxStart)} style={mobile && active === 4 ? { justifyContent: "flex-end" } : undefined}>
                  <span className={styles.pill}>
                    {config.pillLabel} {config.format(reward)}
                  </span>
                </div>
              </foreignObject>
            </svg>
          </div>
          <div className={styles.years} style={{ paddingLeft: left, paddingRight: gutter }}>
            <div className={styles.yearsTrack} role="radiogroup" aria-label={config.yearsLabel}>
              <span className={styles.yearZero}>0 Tahun</span>
              {shares.map((share, index) => (
                <button
                  key={index}
                  className={cn(styles.year, index === active && styles.yearActive, index === 3 && styles.hideMobile)}
                  style={{ left: `${share * 100}%` }}
                  type="button"
                  role="radio"
                  aria-checked={index === active}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.yearRadio} />
                  <span className={styles.yearLabel}>{index + 1} Tahun</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.footnotes}>{footnotes}</div>
      </div>
    </section>
  );
}
