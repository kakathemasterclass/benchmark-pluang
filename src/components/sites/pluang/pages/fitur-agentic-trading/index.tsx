import { PageShell } from "../../shared/page-shell";
import { AgenticHero } from "./agentic-hero";
import { McpSteps } from "./mcp-steps";
import { FeatureShowcase } from "./feature-showcase";
import { MarketCoverage } from "./market-coverage";
import { AgenticFaq } from "./agentic-faq";
import styles from "./agentic-trading-page.module.css";

export function FiturAgenticTradingPage() {
  return (
    <PageShell theme="dark" widget={false}>
      <div className={styles.agenticPage}>
        <AgenticHero />
        <McpSteps />
        <FeatureShowcase />
        <MarketCoverage />
        <AgenticFaq />
      </div>
    </PageShell>
  );
}
