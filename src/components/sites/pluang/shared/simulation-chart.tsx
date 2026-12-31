"use client";

import { useState, type ReactNode } from "react";
import { monotonePath } from "./monotone-path";
import { useWidth } from "./use-width";
import styles from "./simulation-chart.module.css";

export interface SimulationPoint {
  /** Leveraged result. */
  gain: number;
  /** Result of simply holding the asset. */
  spot?: number;
}

interface SimulationChartProps {
  points: SimulationPoint[];
  selected: number;
  /** Labels under the axis; omitted on the futures and commodity charts. */
  xLabels?: string[];
  tooltip: (point: SimulationPoint) => ReactNode;
  tooltipClassName?: string;
}

const HEIGHT = 400;
const LEFT = 80;
const RIGHT = 30;
const TOP = 10;
const BOTTOM = 365;

/** Square-root scale, so small gains stay readable next to large ones. */
const root = (value: number) => Math.sign(value) * Math.sqrt(Math.abs(value));

/** Round tick values, four to six of them. */
function ticks(max: number) {
  const rough = max / 5;
  const power = 10 ** Math.floor(Math.log10(rough));
  const error = rough / power;
  const step = power * (error >= Math.sqrt(50) ? 10 : error >= Math.sqrt(10) ? 5 : error >= Math.sqrt(2) ? 2 : 1);
  return Array.from({ length: Math.floor(max / step) + 1 }, (_, index) => index * step);
}

export function SimulationChart({ points, selected, xLabels, tooltip, tooltipClassName }: SimulationChartProps) {
  const [box, width] = useWidth<HTMLDivElement>(619);
  const [hover, setHover] = useState<{ index: number; y: number } | null>(null);

  const values = points.flatMap(({ gain, spot }) => (spot === undefined ? [gain] : [gain, spot]));
  const low = root(Math.min(0, ...values));
  const high = root(Math.max(...values));
  const right = Math.max(width - RIGHT, LEFT + 10);
  const x = (index: number) => LEFT + ((right - LEFT) * index) / (points.length - 1);
  const y = (value: number) => BOTTOM - ((root(value) - low) / (high - low)) * (BOTTOM - TOP);
  const yTicks = ticks(Math.max(...values));
  const line = (key: keyof SimulationPoint) => monotonePath(points.map((point, index) => [x(index), y(point[key] ?? 0)]));
  const flip = hover !== null && x(hover.index) + 220 > width;

  return (
    <div
      ref={box}
      className={styles.chart}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const index = Math.round(((event.clientX - rect.left - LEFT) / (right - LEFT)) * (points.length - 1));
        setHover({ index: Math.min(points.length - 1, Math.max(0, index)), y: event.clientY - rect.top });
      }}
      onPointerLeave={() => setHover(null)}
    >
      <svg width={width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden="true">
        {[...yTicks.map(y), TOP, BOTTOM].map((at, index) => (
          <line key={index} x1={LEFT} y1={at} x2={right} y2={at} stroke="#202224" />
        ))}
        <path d={`M${LEFT},${TOP}V${BOTTOM}H${right}`} stroke="#666" fill="none" />
        {yTicks.map((tick) => (
          <g key={tick}>
            <line x1={LEFT - 6} y1={y(tick)} x2={LEFT} y2={y(tick)} stroke="#666" />
            <text x={LEFT - 8} y={y(tick)} dy="0.355em" textAnchor="end">{`$${tick}`}</text>
          </g>
        ))}
        {xLabels?.map((label, index) => (
          <g key={label}>
            <line x1={x(index)} y1={BOTTOM + 6} x2={x(index)} y2={BOTTOM} stroke="#666" />
            <text x={x(index)} y={BOTTOM + 8} dy="0.71em" textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
        <line x1={x(selected + 1)} y1={TOP} x2={x(selected + 1)} y2={BOTTOM} stroke="#666" strokeDasharray="3 3" />
        {hover && <line x1={x(hover.index)} y1={TOP} x2={x(hover.index)} y2={BOTTOM} stroke="#ccc" />}
        <path d={line("gain")} stroke="#02f690" strokeWidth={2} fill="none" />
        {points[0].spot !== undefined && <path d={line("spot")} stroke="#6b7073" strokeWidth={2} fill="none" />}
        {hover && (
          <>
            <circle cx={x(hover.index)} cy={y(points[hover.index].gain)} r={4} fill="#02f690" stroke="#fff" strokeWidth={2} />
            {points[hover.index].spot !== undefined && (
              <circle cx={x(hover.index)} cy={y(points[hover.index].spot ?? 0)} r={4} fill="#6b7073" stroke="#fff" strokeWidth={2} />
            )}
          </>
        )}
      </svg>
      {hover && (
        <div
          className={`${styles.tooltip} ${tooltipClassName ?? ""}`}
          style={{ transform: `translate(${x(hover.index) + (flip ? -10 : 10)}px, ${hover.y + 10}px) translateX(${flip ? "-100%" : "0"})` }}
        >
          {tooltip(points[hover.index])}
        </div>
      )}
    </div>
  );
}
