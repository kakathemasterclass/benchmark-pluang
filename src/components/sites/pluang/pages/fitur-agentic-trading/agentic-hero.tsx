import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { HeroPrompt } from "./hero-prompt";
import { WaveCanvas } from "./wave-canvas";
import styles from "./agentic-hero.module.css";

export function AgenticHero() {
  return (
    <div className={styles.hero} id="agentic-hero">
      <WaveCanvas />
      <div className={cn(styles.stage, styles.d1, styles.eyebrow)}>Platform Agentic Trading Pertama di Indonesia</div>
      <h1 className={cn(styles.stage, styles.d2, styles.title)}>{"Analisis portofolio, tes strategi, dan trading dengan "}<em>Pluang Agentic Trading</em></h1>
      <div className={cn(styles.stage, styles.d3, styles.prompt)}>
        <div className={styles.promptBox}>
          <div className={styles.promptInput}>
            <HeroPrompt />
          </div>
        </div>
      </div>
      <div className={cn(styles.stage, styles.d4)}>
        <PageLink className={styles.cta} href="#mcp-steps">Hubungkan Pluang MCP</PageLink>
      </div>
      <div className={cn(styles.stage, styles.d5, styles.disclaimer)}>Bantuan trading AI memiliki risiko finansial. Setiap order membutuhkan persetujuanmu.</div>
    </div>
  );
}
