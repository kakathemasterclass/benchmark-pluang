"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ArrowIcon, SliderCaretIcon } from "./icons";
import { PageLink } from "./shared/page-link";
import styles from "./start-trading.module.css";

const STEPS = [
  { title: "Aura AI", description: "Hemat waktu analisis dengan insight pasar berbasis AI", path: "/fitur/aura-ai" },
  { title: "Advanced Order", description: "Atur strategi trading dengan Limit Order, Stop Loss, dan lainnya", path: "/fitur/fitur-pro" },
  { title: "Leverage", description: "Tingkatkan buying power hingga 25x untuk membuka posisi lebih besar", path: "/fitur/leverage" },
  { title: "Signals", description: "Temukan potensi peluang lebih cepat lewat sinyal pasar dari para ahli", path: "/akademi/blog/expert-signals" },
  { title: "24-Hour Market", description: "Manfaatkan peluang saham AS di luar jam pasar reguler", path: "/fitur/24-hour-market" },
];

export function StartTrading() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(slider);
    return () => observer.disconnect();
  }, []);

  const move = (offset: number) => setActive((current) => (current + offset + STEPS.length) % STEPS.length);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Fitur Lengkap untuk
          <br />
          <span>Investasi yang Lebih Optimal</span>
        </h2>
        <div ref={sliderRef} className={styles.slider}>
          <div className={styles.figure}>
            <button type="button" className={cn(styles.arrow, styles.previous)} aria-label="Sebelumnya" onClick={() => move(-1)}>
              <SliderCaretIcon />
            </button>
            <AssetImage key={active} file={`investmentStep${active + 1}.webp`} width={553} height={1133} alt={STEPS[active].title} />
            <button type="button" className={cn(styles.arrow, styles.next)} aria-label="Berikutnya" onClick={() => move(1)}>
              <SliderCaretIcon />
            </button>
          </div>
          <div className={styles.steps} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            {STEPS.map((step, index) => (
              <PageLink key={step.title} href={step.path} className={cn(styles.step, index === active && styles.active)}>
                {index === active && (
                  <span className={cn(styles.progress, (!visible || hovered) && styles.paused)} onAnimationEnd={() => move(1)} />
                )}
                <div className={styles.body}>
                  <div className={styles.name}>
                    {step.title}
                    <span className={styles.goMobile}>
                      <ArrowIcon />
                    </span>
                  </div>
                  <div className={styles.description}>{step.description}</div>
                </div>
                {index === active && <ArrowIcon className={styles.go} />}
              </PageLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
