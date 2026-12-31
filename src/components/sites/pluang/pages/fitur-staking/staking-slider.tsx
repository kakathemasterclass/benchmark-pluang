"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import styles from "./staking-slider.module.css";

const STEP_CARDS = [
  { stepTitle: "1. Kunjungi halaman Staking", stepDescription: "Buka halaman Staking dari halaman utama." },
  {
    stepTitle: "2. Pilih crypto yang ingin kamu stake",
    stepDescription: "Cek aset crypto yang tersedia dan pilih salah satu untuk mulai staking.",
  },
  {
    stepTitle: "3. Tentukan jumlah yang ingin kamu stake",
    stepDescription: "Masukkan jumlah yang ingin kamu stake dan konfirmasi transaksinya.",
  },
  { stepTitle: "4. Mulai dapatkan reward!", stepDescription: "Reward dari staking akan mulai berjalan setelah periode bonding berakhir." },
];

const PANELS = [
  { image: "start-staking-4-EN.webp", alt: "Kunjungi halaman Staking" },
  { image: "start-staking-2-EN.webp", alt: "Pilih crypto yang ingin kamu stake" },
  { image: "start-staking-1-EN.webp", alt: "Tentukan jumlah yang ingin kamu stake" },
  { image: "start-staking-3-EN.webp", alt: "Mulai dapatkan reward!" },
];

export function StakingSlider() {
  const [active, setActive] = useActiveStep(4, 5000);
  const panel = PANELS[active];
  return (
    <div className={styles.stakingSliderWrapper}>
      <div className={cn("body-container", styles.stakingSliderContainer)}>
        <div className={cn(styles.sectionTitle, styles.titleBlock)}>Cara memulai Staking</div>
        <div className={styles.sliderWrapper}>
          <div className={styles.imageHolder}>
            <PageImage className={styles.sliderImage} file={panel.image} width={369} height={600} alt={panel.alt} />
          </div>
          <div className={styles.stepsColumn}>
            <div className={cn(styles.sectionTitle, styles.titleBlock2)}>Cara memulai Staking</div>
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
