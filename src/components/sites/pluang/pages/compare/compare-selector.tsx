"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SOURCE_ORIGIN } from "../../links";
import { useDismiss } from "../../shared/use-dismiss";
import { AssetPicker, type CompareAsset } from "./asset-picker";
import styles from "./compare-selector.module.css";

const SLOTS = [0, 1];

/** Both picks are made here; the comparison itself needs live prices and opens on pluang.com. */
export function CompareSelector() {
  const [assets, setAssets] = useState<(CompareAsset | undefined)[]>([undefined, undefined]);
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  useDismiss(root, open !== null, () => setOpen(null));

  function pick(slot: number, asset: CompareAsset) {
    const next = assets.map((current, index) => (index === slot ? asset : current));
    setAssets(next);
    setOpen(null);
    const [first, second] = next;
    if (first && second) window.open(`${SOURCE_ORIGIN}/compare/${first.ticker}-vs-${second.ticker}`, "_self");
  }

  return (
    <div ref={root} className={cn(styles.selector, open !== null && styles.selectorOpen)}>
      <div className={styles.selCard}>
        <div className={styles.selRow}>
          {SLOTS.map((slot) => {
            const asset = assets[slot];
            return [
              slot === 1 && <span key="vs" className={styles.vsBadge} aria-hidden>VS</span>,
              <div key={slot} className={styles.selHolder}>
                <button
                  type="button"
                  className={cn(styles.selField, open === slot && styles.selActive, !asset && open !== slot && styles.selDim)}
                  aria-haspopup="listbox"
                  aria-expanded={open === slot}
                  disabled={slot === 1 && !assets[0]}
                  onClick={() => setOpen(open === slot ? null : slot)}
                >
                  {asset ? (
                    // eslint-disable-next-line @next/next/no-img-element -- icon of one of 3,000+ assets, served by the source
                    <img src={asset.icon} alt="" width={26} height={26} />
                  ) : (
                    <span className={styles.plus}>+</span>
                  )}
                  <span className={styles.lbl}>{asset?.name ?? `Pilih aset ${slot + 1}`}</span>
                </button>
              </div>,
            ];
          })}
        </div>
        <p className={styles.selHint}>Pilih aset 1 dulu — daftar ini akan difilter ke kelas yang sama</p>
        {open !== null && (
          <div className={styles.pickerHolder}>
            <AssetPicker key={open} other={assets[1 - open]} onPick={(asset) => pick(open, asset)} />
          </div>
        )}
      </div>
    </div>
  );
}
