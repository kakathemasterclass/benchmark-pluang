import type { Metadata } from "next";
import { PanduanPelaporanPajakPage } from "@/components/sites/pluang/pages/panduan-pelaporan-pajak";

export const metadata: Metadata = {
  title: "Panduan Pelaporan Pajak – Pluang",
  description: "Informasi lengkap mengenai implikasi pajak dari trading di Pluang. Unduh laporan pajak dengan mudah.",
};

export default function Page() {
  return <PanduanPelaporanPajakPage />;
}
