import type { Metadata } from "next";
import { ProdukOptionsTradingPage } from "@/components/sites/pluang/pages/produk-options-trading";

export const metadata: Metadata = {
  title: "Options Trading – Maksimalkan Peluang Market | Pluang",
  description: "Daftar untuk early access Pluang Options Trading dengan biaya 0% dan sinyal opsi gratis.",
};

export default function Page() {
  return <ProdukOptionsTradingPage />;
}
