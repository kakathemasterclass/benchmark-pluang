import type { Metadata } from "next";
import { FiturPocketPage } from "@/components/sites/pluang/pages/fitur-pocket";

export const metadata: Metadata = {
  title: "Pluang Pocket – Koleksi Aset Pilihan untukmu",
  description: "Beli berbagai coin kripto atau saham AS dalam satu transaksi untuk diversifikasi portofolio. Cek Pluang Pocket sekarang!",
};

export default function Page() {
  return <FiturPocketPage />;
}
