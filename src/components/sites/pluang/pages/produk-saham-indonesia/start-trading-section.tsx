"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import styles from "./start-trading-section.module.css";

const STEPS = [
  {
    titleText: "1. Lakukan verifikasi dan aktifkan RDN",
    span: "Selesaikan Verifikasi Aset Indonesia dan aktifkan Rekening Dana Nasabah (RDN) kamu.",
  },
  { titleText: "2. Top up Saldo RDN", span: "Buka halaman Saldo dan top up Saldo RDN." },
  { titleText: "3. Temukan saham yang tersedia", span: "Pada halaman Eksplor, buka tab “ID” dan pilih “Saham”." },
  { titleText: "4. Mulai trading Saham Indonesia! ", span: "Pilih saham yang kamu inginkan dan masukkan detailnya untuk membuat order. " },
];

const PANELS = [
  { image: "start-trading-image-ID-1.webp", alt: "Lakukan verifikasi dan aktifkan RDN" },
  { image: "start-trading-image-ID-2.webp", alt: "Top up Saldo RDN" },
  { image: "start-trading-image-ID-3.webp", alt: "Temukan saham yang tersedia" },
  { image: "start-trading-image-ID-4.webp", alt: "Mulai trading Saham Indonesia! " },
];

export function StartTradingSection() {
  const [active, setActive] = useActiveStep(4);
  const panel = PANELS[active];
  return (
    <div className={cn("body-container", styles.mainContainer)}>
      <div className={styles.stepsContainer}>
        <div className={styles.stepsList}>
          <h2 className={styles.heading}>Cara memulai trading Saham Indonesia</h2>
          <ul>
            {STEPS.map((item, index) => (
              <li key={index} className={cn(styles.steps, active === index && styles.active)} onClick={() => setActive(index)}>
                <div className={styles.title}>{item.titleText}{active === index && (<span>{item.span}</span>)}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.imageHolder}>
          <PageImage file={panel.image} width={324} height={574} alt={panel.alt} />
        </div>
      </div>
    </div>
  );
}
