import type { Metadata } from "next";
import { FiturIdrRewardPage } from "@/components/sites/pluang/pages/fitur-idr-reward";

export const metadata: Metadata = {
  title: "Dapatkan Reward Bulanan dari Saldo IDR Savings di Pluang",
  description: "Jangan biarkan saldo IDR Savings kamu menganggur. Dapatkan reward yang dihitung harian dan dibayarkan bulanan, tanpa jangka waktu dan tanpa saldo minimum.",
};

export default function Page() {
  return <FiturIdrRewardPage />;
}
