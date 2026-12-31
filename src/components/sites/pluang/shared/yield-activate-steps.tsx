"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "./page-image";
import { NavNextIcon, NavPrevIcon } from "./page-icons";
import { useActiveStep } from "./use-active-step";
import styles from "./styles/yield-activate-steps.module.css";

const STEP_DURATION = 5000;

interface YieldActivateStepsProps {
  title: string;
  steps: { title: string; image: string }[];
  className?: string;
  mediumNumbers?: boolean;
}

/** Advances every five seconds and waits while the pointer is on the step list. */
export function YieldActivateSteps({ title, steps, className, mediumNumbers }: YieldActivateStepsProps) {
  const [held, setHeld] = useState(false);
  const [active, setActive] = useActiveStep(steps.length, STEP_DURATION, held);
  const move = (by: number) => setActive((active + by + steps.length) % steps.length);
  const step = steps[active];

  return (
    <section className={cn(styles.section, className)}>
      <div className="body-container">
        <h2 className={styles.sectionTitle}>{title}</h2>
        <div className={styles.sliderWrapper}>
          <div className={styles.imageHolder}>
            <button className={cn(styles.nav, styles.navPrev)} type="button" aria-label="Langkah sebelumnya" onClick={() => move(-1)}><NavPrevIcon style={{ display: "block" }} /></button>
            <PageImage className={styles.sliderImage} file={step.image} width={369} height={600} alt={step.title} />
            <button className={cn(styles.nav, styles.navNext)} type="button" aria-label="Langkah berikutnya" onClick={() => move(1)}><NavNextIcon style={{ display: "block" }} /></button>
          </div>
          <div className={styles.stepsColumn}>
            <div className={styles.stepsList} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
              {steps.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={cn(styles.stepCard, active === index && styles.active)}
                  aria-current={active === index ? "step" : undefined}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.progressBar}>
                    {active === index && (
                      <span key={String(held)} className={styles.progressFill} style={{ "--step-duration": `${STEP_DURATION}ms` } as CSSProperties} />
                    )}
                  </span>
                  <span className={cn(styles.stepNumber, mediumNumbers && styles.stepNumberMedium)}>{index + 1}</span>
                  <span className={styles.stepTitle}>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
