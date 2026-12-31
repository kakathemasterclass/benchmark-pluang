import type { Metadata } from "next";
import { BiayaPage } from "@/components/sites/pluang/pages/biaya";

export const metadata: Metadata = {
  title: "Biaya Transaksi & Trading Pluang – Transparan",
  description: "Lihat rincian biaya transaksi semua aset di Pluang: Saham AS, options, crypto, futures, saham Indonesia, reksa dana & emas. Tanpa biaya tersembunyi.",
};

export default function Page() {
  return <BiayaPage />;
}
