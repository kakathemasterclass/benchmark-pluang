"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./asset-picker.module.css";

type AssetClass = "crypto" | "us" | "id";

export interface CompareAsset {
  assetClass: AssetClass;
  /** Slug used by the comparison pages, e.g. btc-idr or bbca-idss. */
  ticker: string;
  symbol: string;
  name: string;
  icon: string;
}

/** Symbol, name and icon file; Indonesian stocks without one use their own symbol. */
type AssetRow = [symbol: string, name: string, icon: string];

const ASSETS_URL = "/sites/pluang/data/compare-assets.json";
const ICONS_URL = "https://image-cdn.pluang.com";
const SHOWN = 30;

const CLASSES: Record<AssetClass, { label: string; suffix: string; icon: (symbol: string, file: string) => string }> = {
  crypto: { label: "Crypto", suffix: "-idr", icon: (_, file) => `${ICONS_URL}/icons/light/cryptocurrency/asset-icons/${file}` },
  us: { label: "Saham AS", suffix: "", icon: (_, file) => `${ICONS_URL}/icons/light/global-stocks/${file}` },
  id: { label: "Saham ID", suffix: "-idss", icon: (symbol, file) => `${ICONS_URL}/indo-stock/light/asset-icons/${file || symbol.toLowerCase()}.svg` },
};

const CHIPS: { label: string; value: AssetClass | null }[] = [
  { label: "Semua", value: null },
  { label: "Crypto", value: "crypto" },
  { label: "Saham AS", value: "us" },
  { label: "Saham ID", value: "id" },
];

function toAssets(rows: Record<AssetClass, AssetRow[]>): CompareAsset[] {
  return (Object.keys(CLASSES) as AssetClass[]).flatMap((assetClass) => {
    const { suffix, icon } = CLASSES[assetClass];
    return rows[assetClass].map(([symbol, name, file]) => ({
      assetClass,
      ticker: `${symbol.toLowerCase()}${suffix}`,
      symbol,
      name,
      icon: icon(symbol, file),
    }));
  });
}

interface AssetPickerProps {
  /** Asset in the other slot; comparisons stay within its class. */
  other?: CompareAsset;
  onPick: (asset: CompareAsset) => void;
}

export function AssetPicker({ other, onPick }: AssetPickerProps) {
  const [assets, setAssets] = useState<CompareAsset[]>([]);
  const [query, setQuery] = useState("");
  const [chip, setChip] = useState<AssetClass | null>(null);
  const locked = other?.assetClass;
  const assetClass = locked ?? chip;

  useEffect(() => {
    const request = new AbortController();
    fetch(ASSETS_URL, { signal: request.signal })
      .then((response) => response.json())
      .then((rows: Record<AssetClass, AssetRow[]>) => setAssets(toAssets(rows)))
      .catch(() => {});
    return () => request.abort();
  }, []);

  const shown = useMemo(() => {
    const words = query.trim().toLowerCase();
    return assets
      .filter((asset) => asset.ticker !== other?.ticker && (!assetClass || asset.assetClass === assetClass))
      .filter((asset) => asset.name.toLowerCase().includes(words) || asset.symbol.toLowerCase().includes(words))
      .slice(0, SHOWN);
  }, [assets, assetClass, other, query]);

  return (
    <div className={styles.picker}>
      <input
        className={styles.search}
        type="text"
        value={query}
        placeholder="Cari nama aset atau ticker"
        aria-label="Cari nama aset atau ticker"
        autoFocus
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className={styles.chips}>
        {CHIPS.map(({ label, value }) => {
          const unavailable = locked !== undefined && value !== locked;
          return (
            <button
              key={label}
              type="button"
              className={cn(styles.chip, value === assetClass && styles.chipActive, unavailable && styles.chipLocked)}
              aria-pressed={value === assetClass}
              aria-disabled={unavailable}
              title={unavailable ? "Perbandingan lintas kelas aset tidak tersedia" : undefined}
              onClick={() => {
                if (!unavailable) setChip(value);
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
      <ul className={styles.list}>
        {shown.map((asset) => (
          <li key={asset.ticker}>
            <button type="button" className={styles.row} onClick={() => onPick(asset)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- icon of one of 3,000+ assets, served by the source */}
              <img src={asset.icon} alt="" width={34} height={34} loading="lazy" />
              <span className={styles.rowText}>
                <span className={styles.rowName}>{asset.name}</span>
                <span className={styles.rowMeta}>{asset.symbol} · {CLASSES[asset.assetClass].label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.hint}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M7 6.3v3.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="7" cy="4.5" r="0.8" fill="currentColor" />
        </svg>
        <span>
          {locked
            ? `Difilter ke ${CLASSES[locked].label} — perbandingan berlaku dalam satu kelas aset`
            : "Perbandingan berlaku dalam satu kelas aset — memilih aset 1 akan memfilter aset 2"}
        </span>
      </p>
    </div>
  );
}
