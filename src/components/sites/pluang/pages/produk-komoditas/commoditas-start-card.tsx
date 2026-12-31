"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import styles from "./commoditas-start-card.module.css";

const STEP_CARDS = [
  { stepTitle: "1. Tambah saldo USD Margin (Komoditas)", stepDescription: "Top up saldo margin kamu dari Saldo USD atau Saldo IDR." },
  { stepTitle: "2. Jelajahi kontrak Komoditas yang tersedia", stepDescription: "Pilih kontrak pilihanmu di halaman Eksplor. " },
  { stepTitle: "3. Mulai trading Komoditas!", stepDescription: "Isi detail order dan buat ordermu untuk membuka posisi." },
];

const PANELS = [
  { image: "commoditiesStepId1.webp", alt: "Tambah saldo USD Margin (Komoditas)" },
  { image: "commoditiesStepId2.webp", alt: "Jelajahi kontrak Komoditas yang tersedia" },
  { image: "commoditiesStepId3.webp", alt: "Mulai trading Komoditas!" },
];

export function CommoditasStartCard() {
  const [active, setActive] = useActiveStep(3, 5000);
  const panel = PANELS[active];
  return (
    <div className={styles.commoditySliderWrapper}>
      <div className={cn("body-container", styles.commoditySliderContainer)}>
        <div className={cn(styles.sectionTitle, styles.titleBlock)}>Cara mulai trading Komoditas</div>
        <div className={styles.sliderWrapper}>
          <div className={styles.imageHolder}>
            <PageImage className={styles.sliderImage} file={panel.image} width={369} height={600} alt={panel.alt} />
          </div>
          <div className={styles.stepsColumn}>
            <div className={cn(styles.sectionTitle, styles.titleBlock2)}>Cara mulai trading Komoditas</div>
            <div className={styles.stepsList}>
              {STEP_CARDS.map((item, index) => (
                <div key={index} className={cn(styles.stepCard, active === index && styles.active, active !== index && styles.mobileStepHidden)} onClick={() => setActive(index)} role="button" tabIndex={0}>
                  <div className={styles.progressBar}>
                    <div className={cn(styles.progressFill, active === index && styles.fullWidth, active !== index && styles.hideWidth)} />
                  </div>
                  <div className={styles.stepTitle}>{item.stepTitle}</div>
                  <div className={styles.stepDescription}>{item.stepDescription}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
