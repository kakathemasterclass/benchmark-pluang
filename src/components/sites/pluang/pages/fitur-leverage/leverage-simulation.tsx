import { cn } from "@/lib/utils";
import styles from "./leverage.module.css";

const HEADERS = ["", "Nilai Investasi", "Perubahan Harga", "Keuntungan"];

const COLUMNS = [
  { title: "Tanpa Leverage", values: ["$100", "+10%", "+$10"], column: cn(styles.simulationCard, styles.noLeverage), heading: styles.titleLightBg },
  { title: "2x Leverage", values: ["$200", "+10%", "+$20"], column: cn(styles.simulationCard, styles.tdList), heading: styles.tdListItem, profit: styles.successColor },
  { title: "4x Leverage", values: ["$400", "+10%", "+$40"], column: styles.tdList, heading: styles.tdListItem, profit: styles.successColor },
];

export function LeverageSimulation() {
  return (
    <>
      <div className={cn(styles.modalTitle, "subtitle-1", "font-bold")}>Simulasi Leverage</div>
      <div className={cn(styles.modalDescription, "subtitle-2")}>
        Jika kamu membeli saham senilai $100, dan harganya naik 10%. Berikut simulasi nilai investasi dan keuntungan kamu saat membeli saham tanpa Leverage dan menggunakan Leverage 2x atau 4x:
      </div>
      <div className={styles.simulationContainer}>
        <div className={styles.simulationCard}>
          {HEADERS.map((header) => (
            <div key={header} className={cn(styles.titleHeader, "body-text-2")}>{header}</div>
          ))}
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title} className={column.column}>
            <div className={cn(column.heading, styles.cardBox, "body-text-2", "font-bold")}>{column.title}</div>
            {column.values.map((value, index) => (
              <div key={value} className={cn(styles.cardBox, "body-text-2", index === 2 && "font-bold", index === 2 && column.profit)}>{value}</div>
            ))}
          </div>
        ))}
      </div>
      <div className={cn(styles.modalFooterDescription, "subtitle-2")}>
        Dari simulasi, leverage yang lebih tinggi menghasilkan keuntungan yang lebih tinggi juga. Jadi, ayo coba gunakan Leverage 2x dan 4x!
      </div>
    </>
  );
}
