import { IllustrationIcon } from "./icons";
import styles from "./compare-ghost.module.css";

export function CompareGhost() {
  return (
    <section className={styles.ghost}>
      <div className={styles.illustration}><IllustrationIcon style={{ display: "block" }} /></div>
      <p>Grafik, imbal hasil, statistik utama, teknikal, Aura AI, dan sentimen investor muncul di sini setelah kamu memilih dua aset.</p>
    </section>
  );
}
