"use client";

import { PageLink } from "../../shared/page-link";
import { YieldSimulation, type YieldSimulationConfig } from "../../shared/yield-simulation";
import styles from "./idr-yield-simulation.module.css";

const rupiah = (value: number) => `Rp${Math.floor(value).toLocaleString("id-ID")}`;

function short(value: number) {
  const [unit, suffix] = value >= 1e6 ? [1e6, "jt"] : value >= 1e3 ? [1e3, "rb"] : [1, ""];
  const amount = suffix ? Math.floor((value / unit) * 10 + 1e-6) / 10 : Math.floor(value);
  return `Rp${amount.toLocaleString("id-ID")}${suffix}`;
}

const CONFIG: YieldSimulationConfig = {
  title: "Simulasi Reward IDR",
  fieldLabel: "Jumlah Saldo IDR Savings",
  currency: "IDR",
  initial: "100.000.000",
  decimals: false,
  lead: "Kamu akan menerima reward sebesar:",
  chartLabel: "Grafik estimasi Reward IDR selama 5 tahun",
  yearsLabel: "Jangka waktu",
  pillLabel: "Reward Diterima:",
  // 2.5% a year, compounded monthly.
  rewards: (amount) => [1, 2, 3, 4, 5].map((years) => amount * ((1 + 0.025 / 12) ** (12 * years) - 1)),
  // The source bends the curve so that compounding is visible.
  ease: (ratio) => (ratio + ratio * ratio) / 2,
  ticks: (amount) => {
    const step = 10 ** Math.floor(Math.log10(amount * 0.135)) / 20;
    return [0.04, 0.07, 0.095, 0.115, 0.135].map((share) => Math.floor((amount * share) / step + 1e-6) * step);
  },
  result: (reward) => `+${rupiah(reward)}`,
  note: (years) => (years === 1 ? "dengan 2,50% p.a* dalam 1 tahun" : `dengan 2,50% p.a. dalam ${years} tahun*`),
  format: rupiah,
  short,
  gutter: [112, 66],
  tickOffset: 8,
  filledOnMobile: false,
};

export function IdrYieldSimulation() {
  return (
    <YieldSimulation
      config={CONFIG}
      styles={styles}
      footnotes={
        <>
          <p>
        {"*Reward 2,50% per tahun berlaku untuk member Pluang+. Pengguna reguler mendapat 1,00% per tahun. Besaran reward dapat berubah sewaktu-waktu. Baca "}
        <PageLink href="/tnc/idr-yield-tnc">Syarat dan Ketentuan</PageLink>
      </p>
      <p>**Reward dikenakan PPh Pasal 17 sebesar 15%. Angka di atas adalah nilai sebelum pajak.</p>
        </>
      }
    />
  );
}
