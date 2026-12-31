import type { Metadata } from "next";
import { ProdukPluangEmasPage } from "@/components/sites/pluang/pages/produk-pluang-emas";

export const metadata: Metadata = {
  title: "Investasi Emas Digital: Beli & Nabung Emas Online | Pluang",
  description: "Investasi emas digital di Pluang: beli emas digital & nabung emas online mulai Rp10.000. Beli emas digital dimana saja, aman & berizin Bappebti.",
};

export default function Page() {
  return <ProdukPluangEmasPage />;
}
