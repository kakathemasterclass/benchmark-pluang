import { PageShell } from "../../shared/page-shell";
import { ToolsLandingPage } from "./tools-landing-page";
import { ToolsLandingPage2 } from "./tools-landing-page2";
import { ToolsLandingPage3 } from "./tools-landing-page3";
import { ToolsLandingPage4 } from "./tools-landing-page4";
import { ToolsLandingPage5 } from "./tools-landing-page5";
import styles from "./tools-landing-page.module.css";

const SEO = [
  { text: "Alat keuangan Pluang: konverter mata uang untuk kurs 140+ valuta asing, konverter crypto untuk harga 600+ aset crypto, serta kalkulator emas, kalkulator perak, kalkulator zakat emas, dan simulasi nabung emas. Semuanya gratis, tanpa perlu akun, dengan data pasar terbaru." },
  { text: "Pluang adalah aplikasi investasi multi-aset dengan kripto, saham AS, emas, dan reksa dana. Unduh aplikasi Pluang untuk mulai berinvestasi dengan mudah dan aman." },
];

export function ToolsPage() {
  return (
    <PageShell theme="solid" spaced seo={SEO}>
      <div className={styles.container}>
        <ToolsLandingPage />
        <ToolsLandingPage2 />
        <ToolsLandingPage3 />
        <ToolsLandingPage4 />
        <ToolsLandingPage5 />
      </div>
    </PageShell>
  );
}
