import type { Metadata } from "next";
import { FiturFiturProPage } from "@/components/sites/pluang/pages/fitur-fitur-pro";

export const metadata: Metadata = {
  title: "Pluang – Jadi Pro di Market dengan Fitur Pro",
  description: "Nikmati fitur trading level pro terbaru yang memenuhi semua kebutuhan investasi Anda. Cek selengkapnya di Pluang.",
};

export default function Page() {
  return <FiturFiturProPage />;
}
