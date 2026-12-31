"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Modal } from "../../shared/modal";
import { PageImage } from "../../shared/page-image";
import { useMedia } from "../../shared/use-media";
import assetMarketsStyles from "./asset-markets.module.css";
import styles from "./market-sentiment.module.css";

const POPOVER_WIDTH = 350;
const EDGE = 16;
const INDEX_URL = "https://pluang.com/id/pwa/market-sentiments";

const SENTIMENTS = {
  greed: {
    label: "Greed",
    image: "sentiment-greed.svg",
    description: "Pasar mulai naik karena minat beli semakin meningkat. Harga dapat melonjak, tapi berisiko menjauh dari nilai dasarnya.",
    style: { borderColor: "#BCEEBF", backgroundColor: "#D8F4D1", color: "#1FC62A" },
    href: INDEX_URL,
  },
  neutral: {
    label: "Netral",
    image: "sentiment-neutral.svg",
    description: "Pasar bergerak datar dengan sentimen yang seimbang. Saat seperti ini dapat dimanfaatkan untuk meninjau kembali posisi.",
    style: { borderColor: "#FFCBC9", backgroundColor: "#FFF6F6", color: "#FF504B" },
    href: `${INDEX_URL}?optionTab=us-stocks`,
  },
};

/** Mood of a market: details on hover or focus, and in a dialog on phones. */
export function MarketSentiment({ sentiment }: { sentiment: keyof typeof SENTIMENTS }) {
  const { label, image, description, style, href } = SENTIMENTS[sentiment];
  const small = useMedia("(max-width: 900px)");
  const trigger = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function show() {
    if (small || !trigger.current) return;
    const box = trigger.current.getBoundingClientRect();
    const centred = box.left + box.width / 2 - POPOVER_WIDTH / 2;
    setPosition({ top: box.bottom + 8, left: Math.max(EDGE, Math.min(centred, window.innerWidth - POPOVER_WIDTH - EDGE)) });
  }

  const details = (
    <div className={styles.content}>
      <PageImage file={image} width={130} height={66} />
      <div className={styles.title}>{label}</div>
      <div className={styles.description}>{description}</div>
      <a className={styles.readMore} href={href} target="_blank" rel="noreferrer">Cara perhitungan Fear and Greed Index</a>
    </div>
  );

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={show}
      onMouseLeave={() => setPosition(null)}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPosition(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setPosition(null);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={cn(styles.trigger, assetMarketsStyles.assetStatus)}
        style={style}
        aria-haspopup={small ? "dialog" : undefined}
        onClick={() => {
          if (small) setDialogOpen(true);
        }}
      >
        {label}
      </button>
      {position && (
        <div className={styles.popover} style={position}>
          {details}
        </div>
      )}
      <Modal open={dialogOpen} onClose={() => setDialogOpen(false)} label="Sentimen Pasar">
        {details}
        <button type="button" className={styles.confirm} onClick={() => setDialogOpen(false)}>Mengerti</button>
      </Modal>
    </div>
  );
}
