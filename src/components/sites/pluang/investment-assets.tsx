"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ArrowIcon } from "./icons";
import { PageLink } from "./shared/page-link";
import { PriceChart, type PriceSeries } from "./price-chart";
import prices from "./prices.json";
import styles from "./investment-assets.module.css";

const DURATIONS = ["24H", "1W", "1M", "3M", "YTD", "1Y", "5Y"] as const;
type Duration = (typeof DURATIONS)[number];

const ASSETS = [
  { id: "BTC", name: "Bitcoin", pair: "BTC/IDR", icon: "btc_v1.svg", path: "/asset/crypto/BTC/10000", currency: "Rp" },
  { id: "NVDA", name: "Nvidia Corp", pair: "NVDA", icon: "nvda.svg", path: "/asset/usstock/NVDA/10058", currency: "$" },
  { id: "BBCA", name: "Bank Central Asia", pair: "BBCA", icon: "bbca.svg", path: "/asset/indo-stock/BBCA", currency: "Rp" },
  { id: "GOLD", name: "Emas", pair: "GOLD/IDR", icon: "assetGold.webp", path: "/produk/pluang-emas", currency: "Rp", unit: "/g" },
] as const;
type Asset = (typeof ASSETS)[number];

/** Snapshot captured from the source on 31 Dec 2026; prices do not update. */
const PRICES: Record<Asset["id"], Record<Duration, PriceSeries>> = prices;

function money(value: number, currency: Asset["currency"]): string {
  const digits = currency === "$" ? 2 : 0;
  return currency + Math.abs(value).toLocaleString("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function changeText(series: PriceSeries, currency: Asset["currency"]): string {
  const sign = series.change < 0 ? "-" : "+";
  const pct = Math.abs(series.pct).toLocaleString("id-ID", { maximumFractionDigits: 2 });
  return `${sign}${money(series.change, currency)} (${sign}${pct}%)`;
}

export function InvestmentAssets() {
  const [asset, setAsset] = useState<Asset>(ASSETS[0]);
  const [duration, setDuration] = useState<Duration>("24H");
  const series = PRICES[asset.id][duration];
  const unit = "unit" in asset && <span className={styles.unit}>{asset.unit}</span>;
  const change = <div className={cn(styles.change, series.change < 0 && styles.loss)}>{changeText(series, asset.currency)}</div>;
  const label = `Harga ${asset.name} (${asset.pair})${duration === "24H" ? " Hari Ini" : ""}`;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          2.000+ Aset Investasi
          <br />
          <span>dalam Genggamanmu</span>
        </h2>
        <div className={styles.pills}>
          {ASSETS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.pill}
              aria-pressed={item.id === asset.id}
              onClick={() => {
                setAsset(item);
                setDuration("24H");
              }}
            >
              <AssetImage file={item.icon} width={24} height={24} alt="" />
              {item.id}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.board}>
        <div className={styles.frame}>
          <div className={styles.inner}>
            <div className={styles.head} aria-live="polite">
              <div className={styles.label}>{label}</div>
              <div className={styles.row}>
                <span className={styles.price}>
                  {money(series.price, asset.currency)}
                  {unit}
                </span>
                <PageLink href={asset.path} className={styles.open} aria-label={`Buka ${asset.name}`}>
                  <ArrowIcon />
                </PageLink>
              </div>
              {change}
            </div>
            <div className={styles.chart}>
              {series.points.length > 0 ? (
                <PriceChart series={series} label={label} />
              ) : (
                <div className={styles.gold}>
                  <div className={styles.goldPrice}>
                    {money(series.price, asset.currency)}
                    {unit}
                  </div>
                  {change}
                </div>
              )}
            </div>
            <div className={styles.durations}>
              {DURATIONS.map((item) => (
                <button key={item} type="button" className={styles.duration} aria-pressed={item === duration} onClick={() => setDuration(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <PageLink href="/explore" className={styles.explore}>
        Eksplor Aset Lainnya
      </PageLink>
    </section>
  );
}
