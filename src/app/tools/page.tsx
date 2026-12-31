import type { Metadata } from "next";
import { ToolsPage } from "@/components/sites/pluang/pages/tools";

export const metadata: Metadata = {
  title: "Alat Keuangan Pluang: Konverter Mata Uang, Emas & Zakat",
  description: "Kumpulan alat keuangan gratis dari Pluang: konverter mata uang dan crypto, kalkulator emas dan perak, kalkulator zakat emas, serta simulasi nabung emas.",
};

export default function Page() {
  return <ToolsPage />;
}
