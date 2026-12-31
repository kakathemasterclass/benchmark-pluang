"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { ShareImpactDialog } from "./share-impact-dialog";
import styles from "./millions-impact.module.css";

export interface ImpactCardData {
  title: string;
  image: string;
  percentage: string;
  text: string;
  note?: string;
}

interface ImpactCardProps {
  card: ImpactCardData;
  tab: string;
  /** "<tab>-<card>", as in the names of the share images. */
  shareId: string;
  smallNumber: boolean;
  flipped: boolean;
  onFlip: () => void;
}

/** Card that turns over to its figure; both sides can be shared. */
export function ImpactCard({ card, tab, shareId, smallNumber, flipped, onFlip }: ImpactCardProps) {
  const [sharing, setSharing] = useState(false);

  const actions = (icon: string, label: string) => (
    <div className={styles.shareSection}>
      <button
        className={styles.btnShare}
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setSharing(true);
        }}
      >
        <PageImage file="shareIcon.webp" width={24} height={24} alt="" />
        Bagikan
      </button>
      <button className={styles.btnFlip} type="button" aria-label={label}>
        <PageImage file={icon} width={30} height={30} alt="" />
      </button>
    </div>
  );

  return (
    <div className={cn(styles.card, flipped && styles.flipped)}>
      <div className={styles.cardInner}>
        <div className={styles.cardFront} onClick={onFlip} inert={flipped}>
          <div className={styles.cardTitle}>{card.title}</div>
          <div className={styles.cardIcon}>
            <PageImage file={card.image} width={180} height={180} alt="" />
          </div>
          {actions("blackArrowIcon.webp", `Buka: ${card.title}`)}
        </div>
        <div className={styles.cardBack} onClick={onFlip} inert={!flipped}>
          <div className={styles.cardBackContent}>
            <div className={cn(styles.percentage, smallNumber && styles.indoPercentage)}>{card.percentage}</div>
            <div className={styles.percentageDes2}>{card.text}</div>
            <div className={styles.subDescription}>{card.note}</div>
            <div className={styles.crossIcon}>{actions("blackArrowCrossIcon.webp", "Tutup")}</div>
          </div>
        </div>
      </div>
      <ShareImpactDialog card={card} tab={tab} shareId={shareId} smallNumber={smallNumber} open={sharing} onClose={() => setSharing(false)} />
    </div>
  );
}
