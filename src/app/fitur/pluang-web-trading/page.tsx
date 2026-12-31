import type { Metadata } from "next";
import { FiturPluangWebTradingPage } from "@/components/sites/pluang/pages/fitur-pluang-web-trading";

export const metadata: Metadata = {
  title: "Pluang Web Trading — Platform Trading di Browser & Desktop",
  description: "Web trading Pluang — trading kripto, saham AS, futures, dan options langsung di browser PC atau desktop, dengan keuntungan eksklusif TradingView gratis. Satu akun dengan aplikasi Pluang.",
};

export default function Page() {
  return <FiturPluangWebTradingPage />;
}
