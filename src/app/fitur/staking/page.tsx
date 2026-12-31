import type { Metadata } from "next";
import { FiturStakingPage } from "@/components/sites/pluang/pages/fitur-staking";

export const metadata: Metadata = {
  title: "Staking Crypto Hingga 11,3% APR | Pluang",
  description: "Dapatkan hingga 11,3% APR dengan Staking crypto di Pluang. Reward otomatis, tanpa biaya tersembunyi, tanpa batas. Mulai sekarang.",
};

export default function Page() {
  return <FiturStakingPage />;
}
