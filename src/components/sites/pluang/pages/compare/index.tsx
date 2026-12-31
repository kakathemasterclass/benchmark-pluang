import { PageShell } from "../../shared/page-shell";
import { Compare } from "./compare";
import { Compare2 } from "./compare2";
import { CompareSelector } from "./compare-selector";
import { PopularPairs } from "./popular-pairs";
import { CompareGhost } from "./compare-ghost";
import styles from "./compare-page.module.css";

const SEO = [
  { text: "Bandingkan dua aset apa pun secara berdampingan di Pluang — crypto, saham AS, atau saham Indonesia. Lihat harga real-time, imbal hasil, statistik utama, teknikal, dan insight Aura AI dalam satu tampilan." },
  { text: "Bingung mana yang lebih baik? Lihat perbedaan tiap aset secara langsung — kapitalisasi pasar, valuasi, dividen atau imbal staking, volatilitas, dan sentimen investor — supaya kamu memutuskan berdasarkan data." },
  { text: "Mulai dari perbandingan populer seperti Bitcoin vs Ethereum, Apple vs Microsoft, atau BBCA vs BBRI." },
];

export function ComparePage() {
  return (
    <PageShell theme="solid" spaced seo={SEO}>
      <div className={styles.container}>
        <Compare />
        <Compare2 />
        <CompareSelector />
        <PopularPairs />
        <CompareGhost />
      </div>
    </PageShell>
  );
}
