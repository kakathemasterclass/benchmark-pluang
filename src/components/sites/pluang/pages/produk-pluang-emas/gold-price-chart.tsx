"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { GoldChart } from "./gold-chart";
import { formatChange, formatRupiah, pricesIn, RANGES, type Range } from "./gold-prices";
import durationStyles from "./chart-duration-holder.module.css";
import holderStyles from "./chart-holder.module.css";
import priceStyles from "./current-price-holder.module.css";
import oneDayStyles from "./gold-one-day.module.css";

export function GoldPriceChart() {
  const [range, setRange] = useState<Range>("5Y");
  const [hovered, setHovered] = useState<number | null>(null);
  const points = useMemo(() => pricesIn(range), [range]);

  const first = points[0].price;
  const price = points[hovered ?? points.length - 1].price;
  const change = formatChange(first, price);

  return (
    <>
      <div className={priceStyles.currentPriceHolder}>
        <div className={priceStyles.priceContainer}>
          <div className={priceStyles.currentPrice}>
            {formatRupiah(price)}
            <span className={priceStyles.goldWeight}>/g</span>
          </div>
          <div className={priceStyles.priceSection}>
            <div className={priceStyles.singlePriceContainer}>
              <div className={price >= first ? priceStyles.profitText : priceStyles.lossText}>{change}</div>
              <div className={priceStyles.durationTitle}>{range === "24H" ? "1D" : range}</div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className={holderStyles.chartContainer}>
          {/* Prices are daily, so a day has no line to draw; the source shows the figure instead. */}
          {range === "24H" ? (
            <div className={oneDayStyles.oneDayPrice}>
              <div className={oneDayStyles.priceRow}>{formatRupiah(price)}<span className={oneDayStyles.goldWeight}>/g</span></div>
              <div className={cn(oneDayStyles.changeRow, price > first ? oneDayStyles.profit : price < first ? oneDayStyles.loss : oneDayStyles.neutral)}>
                <span>{change}</span>
                <span className={oneDayStyles.durationTitle}>1D</span>
              </div>
            </div>
          ) : (
            <GoldChart points={points} hovered={hovered} onHover={setHovered} />
          )}
        </div>
        <div className={holderStyles.durationContainer}>
          <div className={durationStyles.durationHolder}>
            {RANGES.map((item) => (
              <button
                key={item}
                type="button"
                className={item === range ? durationStyles.selectedDurationItem : durationStyles.durationItem}
                aria-pressed={item === range}
                onClick={() => {
                  setHovered(null);
                  setRange(item);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
