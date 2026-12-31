"use client";

import { useEffect, useRef, useState } from "react";

export interface PriceSeries {
  price: number;
  change: number;
  pct: number;
  max: number;
  min: number;
  /** Horizontal slots in the window; may exceed the points so far during a live session. */
  slots: number;
  points: number[][];
}

const AXIS_HEIGHT = 28;
const TIME_ZONE = "Asia/Jakarta";
/** Tick priority inside a day: 12h, 6h, 3h, 1h, 30min, 5min boundaries. */
const INTRADAY_STEPS = [43200, 21600, 10800, 3600, 1800, 300];

function format(seconds: number, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, ...options }).format(seconds * 1000);
}

/** The largest calendar boundary crossed since the previous point decides label and priority. */
function tickFor(current: number, previous: number): { text: string; weight: number } {
  const [now, before] = [new Date(current * 1000), new Date(previous * 1000)];
  if (now.getUTCFullYear() !== before.getUTCFullYear()) return { text: format(current, { year: "numeric" }), weight: 9 };
  if (now.getUTCMonth() !== before.getUTCMonth()) return { text: format(current, { month: "short" }), weight: 8 };
  if (now.getUTCDate() !== before.getUTCDate()) return { text: format(current, { day: "numeric" }), weight: 7 };
  const step = INTRADAY_STEPS.findIndex((size) => Math.floor(current / size) !== Math.floor(previous / size));
  return {
    text: format(current, { hour: "2-digit", minute: "2-digit" }),
    weight: step === -1 ? 0 : INTRADAY_STEPS.length - step,
  };
}

/** Places high-priority labels first, then fills the gaps that are wide enough. */
function placeTicks(points: number[][], slotWidth: number): { index: number; text: string }[] {
  const minimumGap = Math.ceil(75 / slotWidth);
  const averageStep = (points[points.length - 1][0] - points[0][0]) / Math.max(1, points.length - 1);
  const placed: { index: number; text: string }[] = [];
  points
    .map(([time], index) => ({ index, ...tickFor(time, points[index - 1]?.[0] ?? time - averageStep) }))
    .sort((a, b) => b.weight - a.weight || a.index - b.index)
    .forEach(({ index, text }) => {
      if (placed.every((other) => Math.abs(other.index - index) >= minimumGap)) placed.push({ index, text });
    });
  return placed;
}

export function compactPrice(value: number): string {
  const localized = (n: number) => n.toLocaleString("id-ID", { maximumFractionDigits: 2 });
  if (value >= 1e9) return `${localized(value / 1e9)}M`;
  if (value >= 1e6) return `${localized(value / 1e6)}jt`;
  return localized(value);
}

export function PriceChart({ series, label }: { series: PriceSeries; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: Math.floor(entry.contentRect.width), height: Math.floor(entry.contentRect.height) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { width, height } = size;
  const pane = height - AXIS_HEIGHT;
  const { points } = series;
  const closes = points.map(([, value]) => value);
  const high = Math.max(...closes);
  const low = Math.min(...closes);
  const slotWidth = width / series.slots;
  const x = (index: number) => (index + 0.5) * slotWidth;
  // Closing prices fill 20%-90% of the pane; intraday highs and lows may sit just outside.
  const y = (value: number) => pane * (0.2 + (0.7 * (high - value)) / (high - low || 1));
  const color = series.change < 0 ? "#ff7570" : "#02f690";
  const lastY = y(closes[closes.length - 1]);
  const ticks = width > 0 ? placeTicks(points, slotWidth) : [];
  const bounds = [
    { name: "Max", value: series.max, y: y(series.max) },
    { name: "Min", value: series.min, y: y(series.min) },
  ];

  return (
    <div ref={ref} style={{ height: "100%" }}>
      {width > 0 && (
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
          {bounds.map((bound) => {
            const text = `${bound.name} ${compactPrice(bound.value)}`;
            const boxWidth = text.length * 5.6 + 9;
            return (
              <g key={bound.name}>
                <line x1={boxWidth + 6} x2={width} y1={bound.y} y2={bound.y} stroke="#4a4a4a" strokeDasharray="6 6" />
                <rect x={1} y={bound.y - 7} width={boxWidth} height={14} fill="#2c2c2c" />
                <text x={5} y={bound.y + 4} fill="#b3b3b3">
                  {text}
                </text>
              </g>
            );
          })}
          <line
            x1={0}
            x2={width}
            y1={lastY}
            y2={lastY}
            stroke={color}
            strokeDasharray="2 2"
          />
          <polyline
            points={points.map(([, value], index) => `${x(index).toFixed(1)},${y(value).toFixed(1)}`).join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {ticks.map((tick) => (
            <text key={tick.index} x={Math.min(width - 14, Math.max(14, x(tick.index)))} y={pane + 18} textAnchor="middle" fill="#808080">
              {tick.text}
            </text>
          ))}
        </svg>
      )}
    </div>
  );
}
