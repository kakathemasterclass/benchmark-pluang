import { PageShell } from "../../shared/page-shell";
import { BannerSection } from "./banner-section";
import { SmallStepsSection } from "./small-steps-section";
import { PluangFounder } from "./pluang-founder";
import { PluangFounder2 } from "./pluang-founder2";
import { MillionsImpact } from "./millions-impact";
import { Testimonial } from "./testimonial";
import { OnePluangSparks } from "./one-pluang-sparks";
import styles from "./impact-report.module.css";

export function ReportsImpactReportPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.wrapper}>
        <BannerSection />
        <SmallStepsSection />
        <PluangFounder />
        <PluangFounder2 />
        <MillionsImpact />
        <Testimonial />
        <OnePluangSparks />
      </div>
    </PageShell>
  );
}
