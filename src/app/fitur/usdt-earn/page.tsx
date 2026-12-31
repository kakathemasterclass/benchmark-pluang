import type { Metadata } from "next";
import { FiturUsdtEarnPage } from "@/components/sites/pluang/pages/fitur-usdt-earn";

export const metadata: Metadata = {
  title: "USDT Earn: Reward Harian hingga 2,18% APR | Pluang",
  description: "Buat USDT-mu bekerja di Pluang. Dapatkan reward harian hingga 2,18% APR, mulai dari 1 USDT, tanpa biaya dan tanpa batas maksimum.",
};

export default function Page() {
  return <FiturUsdtEarnPage />;
}
