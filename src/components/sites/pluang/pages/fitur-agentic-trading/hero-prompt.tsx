"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./agentic-hero.module.css";

const PROMPTS = [
  "“Bagaimana performa DCA mingguan di BTC selama 3 tahun?”",
  "“Apakah portofolio saya terlalu banyak di teknologi?”",
  "“Bandingkan BBCA dan BBRI secara fundamental.”",
  "“Briefing jam 7 pagi soal portofolio dan sesi AS semalam.”",
];

const INTERVAL = 3000;
const ROLL_OUT = 450;

export function HeroPrompt() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setLeaving(true);
      swap = window.setTimeout(() => {
        setActive((current) => (current + 1) % PROMPTS.length);
        setLeaving(false);
      }, ROLL_OUT);
    }, INTERVAL);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, []);

  return <span key={active} className={cn(styles.promptText, leaving && styles.rollOut)}>{PROMPTS[active]}</span>;
}
