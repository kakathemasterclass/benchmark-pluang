"use client";

import { useEffect, useRef } from "react";
import { BadgeStarIcon, WreathLeftIcon, WreathRightIcon } from "./icons";
import styles from "./testimonials.module.css";

const REVIEWS = [
  { name: "Adeline", quote: "App keren, gampang dipake, reliable and service bagus! Bener-bener app yang paling ok buat investasi emas atau buat nabung!" },
  { name: "Felix", quote: "Pluang so far menjadi app investasi terbaik dan layanannya top. Bisa investasi Saham AS dan Crypto dan pilihannya lengkap. Sangat recommended untuk trader! 👍👍" },
  { name: "Michael", quote: "App terbaik untuk investasi saham AS. Pakainya mudah banget! Dari beginner sampai advanced bisa pakai app ini. Cara order juga gampang dan ga pakai ngelag. Pokoknya paling rekomen pakai Pluang untuk trading saham AS." },
  { name: "Andre", quote: "Bagus udah coba. Gampang pakenya buat yg lagi coba-coba kaya gue." },
  { name: "Luki", quote: "Mantap! Wow, interface nya mudah dipahami sekali. Journey aplikasinya juga sangat simple. Rekomen sekali buat yang mau mulai investasi." },
];

const BADGES = [
  { score: "4,8", store: "Google Play" },
  { score: "4,6", store: "App Store" },
];

const PIXELS_PER_SECOND = 60;

/** Endless strip: drifts left, pauses on hover and can be dragged. Two copies hide the seam. */
function useDriftingTrack() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;
    let hovered = false;
    let dragX: number | null = null;
    let last = 0;
    let frame = 0;

    const render = () => {
      const loop = track.scrollWidth / 2;
      offset = loop > 0 ? ((offset % loop) + loop) % loop : 0;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };
    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 100);
      last = now;
      if (!still && !hovered && dragX === null) {
        offset += (elapsed / 1000) * PIXELS_PER_SECOND;
        render();
      }
      frame = requestAnimationFrame(tick);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    const enter = (event: PointerEvent) => {
      hovered = event.pointerType === "mouse";
    };
    const leave = () => {
      hovered = false;
    };
    const down = (event: PointerEvent) => {
      dragX = event.clientX;
      viewport.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (dragX === null) return;
      offset -= event.clientX - dragX;
      dragX = event.clientX;
      render();
    };
    const up = () => {
      dragX = null;
    };

    visibility.observe(viewport);
    viewport.addEventListener("pointerenter", enter);
    viewport.addEventListener("pointerleave", leave);
    viewport.addEventListener("pointerdown", down);
    viewport.addEventListener("pointermove", move);
    viewport.addEventListener("pointerup", up);
    viewport.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      viewport.removeEventListener("pointerenter", enter);
      viewport.removeEventListener("pointerleave", leave);
      viewport.removeEventListener("pointerdown", down);
      viewport.removeEventListener("pointermove", move);
      viewport.removeEventListener("pointerup", up);
      viewport.removeEventListener("pointercancel", up);
    };
  }, []);

  return { viewportRef, trackRef };
}

export function Testimonials() {
  const { viewportRef, trackRef } = useDriftingTrack();

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Dipercaya oleh 13+ juta investor</h2>
        <div className={styles.badges}>
          {BADGES.map((badge) => (
            <div key={badge.store} className={styles.badge}>
              <div className={styles.rating}>
                <WreathLeftIcon />
                {badge.score}
                <WreathRightIcon />
              </div>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <BadgeStarIcon key={star} />
                ))}
              </div>
              <div className={styles.store}>{badge.store}</div>
            </div>
          ))}
        </div>
      </div>
      <div ref={viewportRef} className={styles.viewport}>
        <div ref={trackRef} className={styles.track}>
          {[false, true].flatMap((copy) =>
            REVIEWS.map((review) => (
              <figure key={`${review.name}-${copy}`} className={styles.card} aria-hidden={copy || undefined}>
                <blockquote className={styles.quote}>&quot;{review.quote}&quot;</blockquote>
                <figcaption className={styles.name}>{review.name}</figcaption>
              </figure>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
