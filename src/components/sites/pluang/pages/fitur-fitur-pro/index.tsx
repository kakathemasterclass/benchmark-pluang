import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { WhatIsCard } from "./what-is-card";
import { ProFeature } from "./pro-feature";
import { ProFeature2 } from "./pro-feature2";
import { ProFeature3 } from "./pro-feature3";
import { ProFeaturesPage } from "./pro-features-page";
import { ProFeature4 } from "./pro-feature4";
import styles from "./pro-features-page.module.css";

export function FiturFiturProPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.page}>
        <HeroBanner />
        <WhatIsCard />
        <ProFeature />
        <ProFeature2 />
        <ProFeature3 />
        <ProFeaturesPage />
        <ProFeature4 />
      </div>
    </PageShell>
  );
}
