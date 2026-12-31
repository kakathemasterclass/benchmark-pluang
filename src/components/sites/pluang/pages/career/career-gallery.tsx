"use client";

import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import careerTabStyles from "./career-tab.module.css";
import styles from "./pluang-gallery.module.css";

const OFFICES = [
  { label: "Indonesia", prefix: "IndonesiaPic" },
  { label: "Singapura", prefix: "singaporePic" },
  { label: "India", prefix: "indiaPic" },
];

const PHOTOS = [1, 2, 3, 4, 5, 6];

export function CareerGallery() {
  const [active, setActive] = useActiveStep(OFFICES.length);
  const { prefix } = OFFICES[active];
  const photo = (number: number, height: string) => (
    <PageImage className="nativeImage" file={`${prefix}_${number}.webp`} width="100%" height={height} fit="none" />
  );
  return (
    <>
      <div className={cn("body-container", styles.container)}>
        <div className={styles.textCenter}>
          <div className={styles.title}>{"Aktivitas & Acara"}</div>
          <div className={styles.subtitle}>Kami selalu berusaha menjadikan Pluang tempat kerja yang menyenangkan dan menginspirasi bagi semuanya.</div>
        </div>
        <div>
          <div className={styles.careerTab}>
            <div className={careerTabStyles.tabContainer}>
              <div className={careerTabStyles.tabsFlexContainer} role="tablist" aria-label="Kantor">
                {OFFICES.map(({ label }, index) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    className={cn(careerTabStyles.tabButton, index === active && careerTabStyles.tabButtonSelected)}
                    aria-selected={index === active}
                    onClick={() => setActive(index)}
                  >
                    <span className={careerTabStyles.tabLabel}>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.galleryItem}>
        <div className={styles.gallery}>
          <div className={styles.galleryContainer}>
            {PHOTOS.map((number) => <Fragment key={number}>{photo(number, "205px")}</Fragment>)}
          </div>
          <div className={styles.infiniteScrolling}>
            <div className={styles.scrollingContent}>
              {/* The row holds every photo twice so its loop has no seam. */}
              {[...PHOTOS, ...PHOTOS].map((number, index) => <Fragment key={index}>{photo(number, "295px")}</Fragment>)}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
