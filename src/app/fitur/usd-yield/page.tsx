import type { Metadata } from "next";
import { FiturUsdYieldPage } from "@/components/sites/pluang/pages/fitur-usd-yield";

export const metadata: Metadata = {
  title: "Dapatkan Yield di Saldo USD – Pluang",
  description: "Manfaatkan suku bunga tinggi USD Yield untuk maksimalkan keuntungan. Mudah dan aman di Pluang.",
};

export default function Page() {
  return <FiturUsdYieldPage />;
}
