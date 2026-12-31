"use client";

import { useEffect, useRef } from "react";
import styles from "./styles/yield-hero-animation.module.css";

const WIDTH = 200;
const HEIGHT = 140;

/** Centre and radius as fractions of the canvas; `drift` is how far each light wanders. */
const LIGHTS = [
  { x: 0.94, y: 0.12, radius: 0.62, drift: 0.05, pace: 0.00023, color: "122, 74, 224" },
  { x: 0.66, y: 0.1, radius: 0.5, drift: 0.08, pace: 0.00031, color: "74, 50, 214" },
  { x: 1, y: 0.62, radius: 0.42, drift: 0.06, pace: 0.00019, color: "112, 70, 196" },
];

function paint(context: CanvasRenderingContext2D, time: number) {
  context.globalCompositeOperation = "source-over";
  context.fillStyle = "#000";
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.globalCompositeOperation = "lighter";
  LIGHTS.forEach(({ x, y, radius, drift, pace, color }, index) => {
    const angle = time * pace + index * 2;
    const centerX = (x + Math.cos(angle) * drift) * WIDTH;
    const centerY = (y + Math.sin(angle * 1.3) * drift) * HEIGHT;
    const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * WIDTH);
    glow.addColorStop(0, `rgba(${color}, .85)`);
    glow.addColorStop(1, `rgba(${color}, 0)`);
    context.fillStyle = glow;
    context.fillRect(0, 0, WIDTH, HEIGHT);
  });
}

/** Slow lights behind the yield heroes; drawn small and blurred by the stylesheet. */
export function YieldHeroAurora() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!canvas.current || !context) return;
    paint(context, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const draw = (time: number) => {
      paint(context, time);
      frame = window.requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = window.requestAnimationFrame(draw);
    });
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.layer} aria-hidden>
      <canvas ref={canvas} className={styles.aurora} width={WIDTH} height={HEIGHT} />
      <div className={styles.veil} />
    </div>
  );
}
