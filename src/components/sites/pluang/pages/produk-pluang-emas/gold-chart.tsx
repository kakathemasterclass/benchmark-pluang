"use client";

import type { PointerEvent } from "react";
import { useWidth } from "../../shared/use-width";
import type { PricePoint } from "./gold-prices";
import styles from "./light-weight-chart.module.css";

const AXIS_HEIGHT = 28;
const UP = "#1FC62A";
const DOWN = "#FF504B";

const tickLabel = {
  year: new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "UTC" }),
  month: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }),
  day: new Intl.DateTimeFormat("en-GB", { day: "numeric", timeZone: "UTC" }),
};
const tooltipDate = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
const thousands = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

const shortPrice = (price: number) => (price >= 1e6 ? `${Number((price / 1e6).toFixed(2))}jt` : thousands.format(price));

/** Time labels: years first, then months, then days, each only where there is room left. */
function timeTicks(points: PricePoint[], spacing: number) {
  const gap = Math.ceil(75 / spacing);
  const kinds = points.map((point, index) => {
    const now = new Date(point.time);
    const before = index ? new Date(points[index - 1].time) : now;
    if (now.getUTCFullYear() !== before.getUTCFullYear()) return "year";
    return now.getUTCMonth() !== before.getUTCMonth() ? "month" : "day";
  });
  const placed: number[] = [];
  for (const kind of ["year", "month", "day"] as const) {
    kinds.forEach((current, index) => {
      if (index && current === kind && placed.every((other) => Math.abs(other - index) >= gap)) placed.push(index);
    });
  }
  return placed.map((index) => ({ index, label: tickLabel[kinds[index]].format(points[index].time) }));
}

interface GoldChartProps {
  points: PricePoint[];
  hovered: number | null;
  onHover: (index: number | null) => void;
}

/** Price line with its lowest, highest and latest value marked. */
export function GoldChart({ points, hovered, onHover }: GoldChartProps) {
  const [root, width] = useWidth<HTMLDivElement>(1064);
  const height = width < 520 ? 280 : width < 860 ? 376 : 388;
  const plot = height - AXIS_HEIGHT;

  const prices = points.map((point) => point.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const last = prices[prices.length - 1];
  const spacing = width / points.length;
  const x = (index: number) => (index + 0.5) * spacing;
  const y = (price: number) => plot * (max === min ? 0.55 : 0.9 - (0.7 * (price - min)) / (max - min));
  const color = last >= prices[0] ? UP : DOWN;

  const marks = [
    { label: `Max ${shortPrice(max)}`, price: max },
    { label: `Min ${shortPrice(min)}`, price: min },
  ];

  function hover(event: PointerEvent<SVGSVGElement>) {
    const left = event.clientX - event.currentTarget.getBoundingClientRect().left;
    onHover(Math.max(0, Math.min(points.length - 1, Math.floor(left / spacing))));
  }

  return (
    <div className={styles.container}>
      <div ref={root} className={styles.chartHolder}>
        <svg
          className={styles.chart}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Grafik harga emas, dari ${shortPrice(prices[0])} ke ${shortPrice(last)} per gram`}
          onPointerMove={hover}
          onPointerDown={hover}
          onPointerLeave={() => onHover(null)}
        >
          {marks.map((mark) => (
            <line key={mark.label} x1="0" x2={width} y1={Math.round(y(mark.price)) + 0.5} y2={Math.round(y(mark.price)) + 0.5} stroke="#D5D7DC" strokeDasharray="6 6" />
          ))}
          <line x1="0" x2={width} y1={Math.round(y(last)) + 0.5} y2={Math.round(y(last)) + 0.5} stroke={color} strokeDasharray="2 2" />
          <polyline points={points.map((point, index) => `${x(index).toFixed(2)},${y(point.price).toFixed(2)}`).join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          {marks.map((mark) => (
            <g key={mark.label} transform={`translate(0 ${Math.round(y(mark.price)) - 8})`}>
              <rect width={mark.label.length * 5.4 + 7} height="16" rx="2" fill="#F3F4F5" />
              <text x="5" y="12" fill="#7E8288">{mark.label}</text>
            </g>
          ))}
          {timeTicks(points, spacing).map((tick) => (
            <text key={tick.index} x={x(tick.index)} y={height - 10} fill="#A0A4AB" textAnchor="middle">{tick.label}</text>
          ))}
          {hovered !== null && (
            <g stroke="#A0A4AB" strokeDasharray="6 6">
              <line x1={x(hovered)} x2={x(hovered)} y1="0" y2={plot} />
              <line x1="0" x2={width} y1={y(prices[hovered])} y2={y(prices[hovered])} />
              <circle cx={x(hovered)} cy={y(prices[hovered])} r="4" fill={color} stroke="#fff" strokeWidth="1" strokeDasharray="none" />
            </g>
          )}
        </svg>
      </div>
      {hovered !== null && (
        <div className={styles.tooltip} style={{ left: Math.max(0, Math.min(width - 100, x(hovered) - 50)) }}>{tooltipDate.format(points[hovered].time)}</div>
      )}
    </div>
  );
}
