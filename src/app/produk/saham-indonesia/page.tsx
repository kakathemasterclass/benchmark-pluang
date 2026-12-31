import type { Metadata } from "next";
import { ProdukSahamIndonesiaPage } from "@/components/sites/pluang/pages/produk-saham-indonesia";

export const metadata: Metadata = {
  title: "Aplikasi Saham Indonesia: Beli & Trading Saham IDX | Pluang",
  description: "Investasi & beli saham Indonesia lewat aplikasi Pluang. Trading 950+ saham IDX seperti BBCA & BBRI dengan mudah, modal kecil, aman & diawasi OJK.",
};

export default function Page() {
  return <ProdukSahamIndonesiaPage />;
}
