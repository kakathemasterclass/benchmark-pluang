import type { Metadata } from "next";
import { ProdukPluangUsStocksPage } from "@/components/sites/pluang/pages/produk-pluang-us-stocks";

export const metadata: Metadata = {
  title: "Investasi Saham Luar Negeri & Saham AS di Pluang",
  description: "Investasi saham luar negeri dan saham AS lewat aplikasi Pluang. Beli saham Apple, Tesla & 650+ saham Amerika mulai Rp5.000 — fraksional, aman, diawasi OJK.",
};

export default function Page() {
  return <ProdukPluangUsStocksPage />;
}
