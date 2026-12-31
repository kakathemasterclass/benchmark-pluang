"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Splide, { type Options } from "@splidejs/splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import "@splidejs/splide/css";
import { cn } from "@/lib/utils";

interface CarouselProps {
  /** Arrows and dots are off unless asked for. `autoScroll: true` keeps the row moving, like the testimonial sliders. */
  options: Omit<Options, "autoScroll"> & { autoScroll?: boolean };
  className?: string;
  children: ReactNode;
}

/** The source uses Splide too, so the options are the ones its pages pass. */
export function Carousel({ options, className, children }: CarouselProps) {
  const root = useRef<HTMLDivElement>(null);
  const settings = JSON.stringify(options);

  useEffect(() => {
    if (!root.current) return;
    const { autoScroll, ...rest } = JSON.parse(settings) as CarouselProps["options"];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splide = new Splide(root.current, { arrows: false, pagination: false, ...rest, rewind: true, autoplay: still ? false : rest.autoplay });
    splide.mount(autoScroll && !still ? { AutoScroll } : {});
    return () => {
      splide.destroy();
    };
  }, [settings]);

  return (
    <div ref={root} className={cn("splide", className)}>
      <div className="splide__track">
        <ul className="splide__list">{children}</ul>
      </div>
    </div>
  );
}

export function CarouselSlide({ className, children }: { className?: string; children: ReactNode }) {
  return <li className={cn("splide__slide", className)}>{children}</li>;
}
