"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { CardArrowIcon, NavNextIcon, NavPrevIcon } from "./page-icons";
import { PageLink } from "./page-link";
import styles from "./styles/yield-other-features.module.css";

interface YieldOtherFeaturesProps {
  features: { title: string; href: string }[];
  className?: string;
}

/** A grid on wide screens; on narrow ones the cards scroll and the arrows move one card. */
export function YieldOtherFeatures({ features, className }: YieldOtherFeaturesProps) {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const card = track.current?.firstElementChild;
    if (card) track.current?.scrollBy({ left: direction * card.clientWidth, behavior: "smooth" });
  }

  return (
    <section className={cn(styles.section, className)}>
      <h2 className={cn("body-container", styles.heading)}>Fitur lain yang mungkin kamu juga sukai</h2>
      <div className={styles.row}>
        <div ref={track} className={cn("body-container", styles.track)}>
          {features.map((feature) => (
            <PageLink key={feature.href} className={styles.card} href={feature.href}>
              <span className={styles.cardTitle}>{feature.title}</span>
              <span className={styles.cardCta}>
                Baca selengkapnya
                <span className={styles.cardArrow}><CardArrowIcon style={{ display: "block" }} /></span>
              </span>
            </PageLink>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button className={styles.control} type="button" aria-label="Fitur sebelumnya" onClick={() => move(-1)}><NavPrevIcon style={{ display: "block" }} /></button>
        <button className={styles.control} type="button" aria-label="Fitur berikutnya" onClick={() => move(1)}><NavNextIcon style={{ display: "block" }} /></button>
      </div>
    </section>
  );
}
