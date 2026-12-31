import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./recurring-simulation.module.css";

const SIMULATION_CARDS: { className?: string; cardHeader: string; cardRows: { div: string; className?: string; value: string }[] }[] = [
  {
    cardHeader: "Lump Sum Investment",
    cardRows: [
      { div: "Return", value: "= 0%" },
      { div: "Average Buy Price", value: "= $170" },
    ],
  },
  {
    className: styles.simulationCardHighlight,
    cardHeader: "Auto Invest",
    cardRows: [
      { div: "Return", className: styles.positive, value: "= +$7.5 (2.4%)" },
      { div: "Average Buy Price", value: "= $162.5" },
    ],
  },
];

export function RecurringSimulation() {
  return (
    <div className={styles.simulationContainer}>
      <div className={cn("title-4", styles.simulationTitle)}>Simulasi Auto Invest</div>
      <div className={cn("subtitle-1", styles.simulationDescription)}>Perbandingan investasi $10 setiap bulan selama setahun vs. investasi $120 sekali saja di awal tahun di AAPL</div>
      <div className={styles.simulationCardContainer}>
        <div className={styles.simulationImageWrapper}>
          <div className={styles.expandIcon}>
            <PageImage file="expandIcon.webp" width={24} height={24} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div>
            <PageImage className={styles.simulationImage} file="recurringSimulationImageId.webp" width={925} height={482} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
        </div>
        <div className={styles.simulationContent}>
          {SIMULATION_CARDS.map((item, index) => (
            <div key={index} className={cn(styles.simulationCard, item.className)}>
              <div className={cn("body-text-2", styles.cardHeader)}>{item.cardHeader}</div>
              <div className={styles.cardBody}>
                {item.cardRows.map((item, index) => (
                  <div key={index} className={styles.cardRow}>
                    <div className="body-text-2">{item.div}</div>
                    <div className={cn("body-text-2", styles.value, item.className)}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
