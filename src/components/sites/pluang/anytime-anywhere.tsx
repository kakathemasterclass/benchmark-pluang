"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ArrowIcon } from "./icons";
import { APP_URL, TRADE_URL, sourceUrl } from "./links";
import styles from "./anytime.module.css";

const CARDS = [
  { label: "Aplikasi Mobile", headline: "Pantau pasar dan kelola portofoliomu di mana saja", href: APP_URL, file: "anyTimeCard2.webp", mobileFile: "anyTimeCardMob1.webp", mobileHeight: 562 },
  { label: "Web Trading", headline: "Trading lebih presisi dengan tools analisis berbasis TradingView", href: TRADE_URL, file: "anyTimeCard1.webp", mobileFile: "anyTimeCardMob2.webp", mobileHeight: 472 },
  { label: "Agentic Trading", headline: "Manfaatkan AI untuk menemukan peluang dan mempermudah analisis investasimu", href: sourceUrl("/fitur/agentic-trading"), file: "anyTimeCard3.webp", mobileFile: "anyTimeCardMob3.webp", mobileHeight: 640 },
];

export function AnytimeAnywhere() {
  const [expanded, setExpanded] = useState(0);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Trading lebih fleksibel.
        <br />
        <span>Kapan pun, di mana pun.</span>
      </h2>
      <div className={styles.cards}>
        {CARDS.map((card, index) => (
          <div key={card.label} className={cn(styles.card, index === expanded && styles.expanded)}>
            <a
              href={card.href}
              className={styles.surface}
              onMouseEnter={() => setExpanded(index)}
              onFocus={() => setExpanded(index)}
            >
              <AssetImage file={card.file} width={1076} height={888} className={styles.image} />
              <div className={styles.head}>
                <div className={styles.text}>
                  <div className={styles.label}>{card.label}</div>
                  <div className={styles.headline}>{card.headline}</div>
                </div>
                <span className={styles.arrow}>
                  <ArrowIcon />
                </span>
              </div>
              <AssetImage file={card.mobileFile} width={656} height={card.mobileHeight} className={styles.imageMobile} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
