import type { Metadata } from "next";
import { AkademiKamusPage } from "@/components/sites/pluang/pages/akademi-kamus";

export const metadata: Metadata = {
  title: "Kamus Pluang | Portal Belajar Istilah-Istilah Dasar Investasi",
  description: "Pelajari daftar istilah investasi umum hingga spesifik dan definisi lengkapnya di Kamus Pluang. Simak Kamus Pluang sebagai panduan memulai perjalanan investasi.",
};

export default function Page() {
  return <AkademiKamusPage />;
}
