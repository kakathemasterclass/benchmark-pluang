"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Modal } from "../../shared/modal";
import { LeverageSimulation } from "./leverage-simulation";
import { PageImage } from "../../shared/page-image";
import styles from "./leverage.module.css";

const WORK_BOXS = [
  { image: "leveragePayIcon1.webp", div: "Kamu bayar $25" },
  { image: "leveragePayIcon3.webp", div: "Dengan Leverage" },
  { image: "leveragePayIcon2.webp", div: "Kamu dapat eksposur ke saham senilai $100" },
];

export function LeverageSection() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.leverageWorkContainer}>
      <div className={cn("title-4", styles.centerTitle)}>Bagaimana cara kerjanya?</div>
      <div className={styles.workDose}>
        {WORK_BOXS.map((item, index) => (
          <div key={index} className={styles.workBox}>
            <PageImage className={styles.workBoxIcon} file={item.image} width={120} height={120} alt="Platform Pluang - investasi kripto, saham, dan emas" />
            <div className={styles.workBoxTitle}>
              <div className="subtitle-1">{item.div}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.informationContainer}>
        <div className="body-text-2">Untuk informasi lebih lanjut tentang cara kerja Leverage,</div>
        <button type="button" className={styles.seeSimulationLink} onClick={() => setOpen(true)}>
          <div className={cn("body-text", styles.linkText)}>lihat simulasi</div>
          <PageImage file="featureArrowRight.webp" width={20} height={20} alt="Platform Pluang - investasi kripto, saham, dan emas" />
        </button>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} label="Simulasi Leverage">
        <LeverageSimulation />
      </Modal>
    </div>
  );
}
