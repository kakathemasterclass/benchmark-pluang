"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import tabSectionStyles from "../../shared/styles/tab-section.module.css";
import howPocketUseStyles from "./how-pocket-use.module.css";

const PANELS = [
  {
    stepColumns: [
      {
        numberBadge: "1",
        stepText: "Investasi di salah satu Pocket pilihan dari bagian “Pocket” di halaman Eksplor.",
        image: "usePocketImageID1.webp",
      },
      {
        numberBadge: "2",
        stepText: "Tentukan alokasi untuk Pocket pilihan kamu, lalu klik “Beli Satu Kali” atau “Auto Invest”.",
        image: "usePocketAllocationID.webp",
      },
      { numberBadge: "3", stepText: "Masukkan jumlah yang ingin kamu investasikan di Pocket tersebut.", image: "usePocketImageID3.webp" },
      {
        numberBadge: "4",
        stepText: "Selesaikan transaksi dan bayar jumlah totalnya, order kamu akan dieksekusi dengan Market Order.",
        image: "usePocketImageID4.webp",
      },
    ],
  },
  {
    stepColumns: [
      {
        numberBadge: "1",
        stepText: "Ketuk “Buat Pocket versi kamu” di bagian “Pocket” di halaman Eksplor.",
        image: "usePocketImageID1.webp",
      },
      {
        numberBadge: "2",
        stepText: "Masukkan nama Pocket kamu, lalu pilih aset yang ingin kamu tambahkan ke Pocket kamu.",
        image: "usePocketImageID5.webp",
      },
      {
        numberBadge: "3",
        stepText: "Tentukan alokasi untuk Pocket versi kamu, lalu klik “Beli Satu Kali” atau “Auto Invest”.",
        image: "usePocketAllocationID.webp",
      },
      {
        numberBadge: "4",
        stepText: "Selesaikan transaksi dan bayar jumlah totalnya, order kamu akan dieksekusi dengan Market Order.",
        image: "usePocketImageID4.webp",
      },
    ],
  },
];

export function HowPocketUse() {
  const [active, setActive] = useActiveStep(2);
  const panel = PANELS[active];
  return (
    <div className={howPocketUseStyles.wrapper}>
      <div className={cn("title-4", howPocketUseStyles.heading)}>Cara menggunakan Pocket</div>
      <div className={howPocketUseStyles.tabsContainer}>
        <div className={tabSectionStyles.tabsContainer}>
          <div className={tabSectionStyles.tabsWrapper}>
            <button className={cn(tabSectionStyles.tab, active === 0 && tabSectionStyles.tabActive)} onClick={() => setActive(0)} type="button" aria-pressed={active === 0}>Beli Pocket Aset Pilihan</button>
            <button className={cn(tabSectionStyles.tab, active === 1 && tabSectionStyles.tabActive)} onClick={() => setActive(1)} type="button" aria-pressed={active === 1}>Buat Pocket Versi Kamu</button>
          </div>
        </div>
      </div>
      <div className={howPocketUseStyles.cardContainer}>
        <div className={howPocketUseStyles.stepsPanel}>
          <div className={howPocketUseStyles.stepsGrid}>
            {panel.stepColumns.map((item, index) => (
              <div key={index} className={howPocketUseStyles.stepColumn}>
                <div className={howPocketUseStyles.stepHeader}>
                  <span className={howPocketUseStyles.numberBadge}>{item.numberBadge}</span>
                  <div className={cn("body-text-2", howPocketUseStyles.stepText)}>{item.stepText}</div>
                </div>
                <div className={howPocketUseStyles.stepImageWrap}>
                  <PageImage file={item.image} width={215} height={300} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
