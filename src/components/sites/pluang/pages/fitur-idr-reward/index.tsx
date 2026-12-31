import { PageShell } from "../../shared/page-shell";
import { YieldActivateSteps } from "../../shared/yield-activate-steps";
import { YieldOtherFeatures } from "../../shared/yield-other-features";
import { IDRYieldPage } from "./idr-yield-page";
import { WhyIdrYield } from "./why-idr-yield";
import { IdrYieldSimulation } from "./idr-yield-simulation";
import { YieldFaq } from "./yield-faq";
import { FinancialSuperApp } from "./financial-super-app";
import styles from "./idr-yield-page.module.css";

const STEPS = [
  { title: "Selesaikan verifikasi untuk mengakses IDR Savings", image: "earning-idr-yield-1-Id.webp" },
  { title: "Buka halaman Saldo dan ketuk banner Reward IDR", image: "earning-idr-yield-2-Id.webp" },
  { title: "Ketuk “Aktifkan Reward IDR”", image: "earning-idr-yield-3-Id.webp" },
  { title: "Kini kamu mulai mendapatkan reward!", image: "earning-idr-yield-4-Id.webp" },
];

const OTHER_FEATURES = [
  { title: "USD Yield", href: "/fitur/usd-yield" },
  { title: "Pluang Web Trading", href: "/fitur/pluang-web-trading" },
  { title: "Pro Features", href: "/fitur/fitur-pro" },
  { title: "Aura AI", href: "/fitur/aura-ai" },
];

export function FiturIdrRewardPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.idrYieldPage}>
        <IDRYieldPage />
        <WhyIdrYield />
        <IdrYieldSimulation />
        <YieldActivateSteps title="Cara mengaktifkan Reward IDR" steps={STEPS} />
        <YieldFaq />
        <YieldOtherFeatures features={OTHER_FEATURES} className={styles.otherFeatures} />
        <FinancialSuperApp />
      </div>
    </PageShell>
  );
}
