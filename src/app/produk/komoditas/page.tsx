import type { Metadata } from "next";
import { ProdukKomoditasPage } from "@/components/sites/pluang/pages/produk-komoditas";

export const metadata: Metadata = {
  title: "Trading XAUUSD & Komoditas di Pluang – Leverage hingga 100x",
  description: "Long atau short emas, perak, dan minyak mentah dengan leverage hingga 100x. Akses eksposur lebih besar dengan modal yang lebih kecil.",
};

export default function Page() {
  return <ProdukKomoditasPage />;
}
