import type { Metadata } from "next";
import { ProdukPluangCryptoPage } from "@/components/sites/pluang/pages/produk-pluang-crypto";

export const metadata: Metadata = {
  title: "Pluang Crypto – Investasi & Trading Kripto Terbaik",
  description: "Aplikasi investasi & trading crypto terpercaya di Indonesia, diawasi OJK. Beli Bitcoin, Ethereum & 620+ koin dengan aman mulai Rp5.000 hanya dalam 3 ketuk.",
};

export default function Page() {
  return <ProdukPluangCryptoPage />;
}
