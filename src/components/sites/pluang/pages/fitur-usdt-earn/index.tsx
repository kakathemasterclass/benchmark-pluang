import { PageShell } from "../../shared/page-shell";
import { YieldActivateSteps } from "../../shared/yield-activate-steps";
import { YieldOtherFeatures } from "../../shared/yield-other-features";
import { USDTYieldPage } from "./usdt-yield-page";
import { WhyUsdtYield } from "./why-usdt-yield";
import { UsdtYieldSimulation } from "./usdt-yield-simulation";
import { YieldFaq } from "./yield-faq";
import { FinancialSuperApp } from "./financial-super-app";
import styles from "./usdt-yield-page.module.css";

const STEPS = [
  { title: "Buka halaman Saldo, lalu ketuk banner USDT Earn untuk memulai", image: "earning-usdt-yield-1-Id.webp" },
  { title: "Masukkan jumlah USDT yang ingin disetor", image: "earning-usdt-yield-2-Id.webp" },
  { title: "USDT kamu akan mulai mendapatkan reward harian setelah proses penyetoran selesai", image: "earning-usdt-yield-3-Id.webp" },
];

const OTHER_FEATURES = [
  { title: "USD Yield", href: "/fitur/usd-yield" },
  { title: "IDR Yield", href: "/fitur/idr-reward" },
  { title: "Staking", href: "/fitur/staking" },
  { title: "Pocket", href: "/fitur/pocket" },
];

export function FiturUsdtEarnPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.usdtEarnPage}>
        <USDTYieldPage />
        <WhyUsdtYield />
        <UsdtYieldSimulation />
        <YieldActivateSteps title="Cara mulai mendapatkan reward dari USDT Earn" steps={STEPS} className={styles.steps} mediumNumbers />
        <YieldFaq />
        <YieldOtherFeatures features={OTHER_FEATURES} className={styles.otherFeatures} />
        <FinancialSuperApp />
      </div>
    </PageShell>
  );
}
