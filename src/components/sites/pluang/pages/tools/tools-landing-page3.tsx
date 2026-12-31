import styles from "./tools-landing-page.module.css";

const STATS = [
  { statV: "6", statL: "Tools Gratis" },
  { statV: "130+", statL: "Mata Uang" },
  { statV: "600+", statL: "Aset Crypto" },
  { statV: "Tersedia setiap saat", statL: "Tanpa perlu akun" },
];

export function ToolsLandingPage3() {
  return (
    <div className={styles.stats}>
      {STATS.map((item, index) => (
        <div key={index} className={styles.stat}>
          <b className={styles.statV}>{item.statV}</b>
          <span className={styles.statL}>{item.statL}</span>
        </div>
      ))}
    </div>
  );
}
