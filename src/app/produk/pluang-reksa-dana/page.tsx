import type { Metadata } from "next";
import { ProdukPluangReksaDanaPage } from "@/components/sites/pluang/pages/produk-pluang-reksa-dana";

export const metadata: Metadata = {
  title: "Investasi Reksa Dana Terbaik di Pluang – Reksadana",
  description: "Investasi reksa dana di Pluang mulai Rp10.000: reksa dana pasar uang, saham, pendapatan tetap & campuran, dikelola manajer investasi profesional & diawasi OJK.",
};

export default function Page() {
  return <ProdukPluangReksaDanaPage />;
}
