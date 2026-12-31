import { PageShell } from "../../shared/page-shell";
import { AuraAI } from "./aura-ai";
import { AuraAI2 } from "./aura-ai2";
import { VideoSection } from "./video-section";
import { AuraStep } from "./aura-step";
import { Faq } from "./faq";
import { WebFooterBanner } from "./web-footer-banner";
import styles from "./aura-ai-page.module.css";

export function FiturAuraAiPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.blackBg}>
        <AuraAI />
        <AuraAI2 />
        <VideoSection />
        <AuraStep />
        <Faq />
        <WebFooterBanner />
      </div>
    </PageShell>
  );
}
