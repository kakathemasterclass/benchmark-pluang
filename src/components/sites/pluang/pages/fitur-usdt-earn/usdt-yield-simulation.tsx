"use client";

import { PageLink } from "../../shared/page-link";
import { YieldSimulation, type YieldSimulationConfig } from "../../shared/yield-simulation";
import styles from "./usdt-yield-simulation.module.css";

/** Cut off after two decimals, never rounded up; the source shows 21,79 for a reward of exactly 21,80. */
function amount(value: number) {
  const cut = Math.max(Math.floor(value * 100 - 1e-6), 0) / 100;
  return cut.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const tether = (value: number) => `₮${amount(value)}`;

const CONFIG: YieldSimulationConfig = {
  title: "Simulasi USDT Earn",
  fieldLabel: "Jumlah Setor",
  currency: "USDT",
  initial: "1.000",
  decimals: true,
  lead: "Reward yang akan kamu dapatkan:",
  chartLabel: "Grafik estimasi reward USDT Earn selama 5 tahun",
  yearsLabel: "Jangka waktu setoran",
  pillLabel: "Reward Earn:",
  rewards: (deposit) => [1, 2, 3, 4, 5].map((years) => deposit * 0.0218 * years),
  ease: (ratio) => ratio,
  ticks: (_, rewards) => rewards,
  result: (reward) => `+${amount(reward)} USDT`,
  note: (years) => `dengan 2,18% APR* dalam ${years} tahun`,
  format: tether,
  short: tether,
  gutter: [112, 82],
  tickOffset: 24,
  filledOnMobile: true,
};

export function UsdtYieldSimulation() {
  return (
    <YieldSimulation
      config={CONFIG}
      styles={styles}
      footnotes={
        <>
          <p>
        {"*Member Pluang+ mendapatkan 2,18% APR, sedangkan pengguna Pluang Reguler mendapatkan 1,08% APR. APR dapat berubah. Baca "}
        <PageLink href="/tnc/crypto-currency-trading-rules">{"Syarat & Ketentuan"}</PageLink>
      </p>
      <p>**Hanya ilustrasi. Mengasumsikan APR tetap, reward tidak diinvestasikan kembali, proses penyetoran 13 hari tanpa reward, serta tidak ada penyetoran atau penarikan tambahan. Reward aktual dapat berbeda.</p>
        </>
      }
    />
  );
}
