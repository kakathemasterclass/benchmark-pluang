"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./demos.module.css";

const STEPS = [
  { title: "Agen mulai bekerja", detail: "Memantau NVDA", time: "02:00" },
  { title: "Kondisi terpenuhi — NVDA -3,20%", detail: "Batas: -3,00%", time: "03:14" },
  { title: "Order disiapkan — Beli $500 NVDA", detail: "Mengecek batasan $500/order", time: "03:14" },
  { title: "Kamu konfirmasi order", detail: "Konfirmasi dalam satu langkah", time: "07:05", confirm: true },
  { title: "Dieksekusi di $172,38", detail: "Laporan dikirim ke chat-mu", time: "07:05" },
];

const START_DELAY = 900;
const STEP_TIME = 1300;
const CONFIRM_TIME = 2200;
const REST_TIME = 3400;

/** Plays through the order steps while it is on screen; finished steps stay ticked. */
export function WorkflowDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [{ done, active }, setProgress] = useState({ done: STEPS.length, active: false });

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;

    function run(step: number) {
      if (step === STEPS.length) {
        timer = window.setTimeout(start, REST_TIME);
        return;
      }
      setProgress({ done: step, active: true });
      timer = window.setTimeout(() => {
        setProgress({ done: step + 1, active: false });
        run(step + 1);
      }, STEPS[step].confirm ? CONFIRM_TIME : STEP_TIME);
    }

    function start() {
      setProgress({ done: 0, active: false });
      timer = window.setTimeout(() => run(0), START_DELAY);
    }

    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (entry.isIntersecting) start();
      else setProgress({ done: STEPS.length, active: false });
    }, { threshold: 0.3 });
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={root}>
      <div className={styles.flowHead}><b>Beli saat turun — NVDA</b><span>AGEN BERJALAN</span></div>
      <div className={styles.flowBody}>
        {STEPS.map((step, index) => {
          const finished = index < done;
          const running = active && index === done;
          return (
            <div key={step.title} className={cn(styles.stepRow, (finished || running) && styles.stepLive, finished && styles.stepDone, running && styles.stepActive)}>
              <div className={styles.stepDot}>{finished && "✓"}</div>
              <div className={styles.stepMain}>
                <b>{step.title}</b>
                <small>{step.detail}</small>
              </div>
              <div className={styles.stepTime}>{step.time}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
