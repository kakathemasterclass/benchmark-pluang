import styles from "./market-coverage.module.css";

const ROWS = [
  { name: "Saham AS", tagline: "Perusahaan global dan penggerak pasar" },
  { name: "Crypto", tagline: "Aset digital yang aktif 24/7" },
  { name: "Emas", tagline: "Hedge saat pasar tidak pasti" },
  { name: "Saham ID", tagline: "Peluang dari pasar lokal" },
  { name: "Reksa Dana", tagline: "Investasi praktis untuk rencana jangka panjang" },
];

export function MarketCoverage() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div>
          <div className={styles.eyebrow}>Cakupan</div>
          <div className={styles.title}>{"Dari Wall Street sampai "}<em>IDX</em></div>
        </div>
        <div className={styles.strip}>
          {ROWS.map((item, index) => (
            <div key={index} className={styles.row}>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.tagline}>{item.tagline}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
