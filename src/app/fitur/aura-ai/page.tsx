import type { Metadata } from "next";
import { FiturAuraAiPage } from "@/components/sites/pluang/pages/fitur-aura-ai";

export const metadata: Metadata = {
  title: "Aura AI by Pluang - Analisa Saham & Crypto Dengan AI | Pluang",
  description: "Trading Saham dan investasi Crypto lebih pintar dengan Aura AI. Dapatkan analisis mulai dari fundamental, teknikal, hingga sentimen pasar berbasis AI langsung di aplikasi Pluang.",
};

export default function Page() {
  return <FiturAuraAiPage />;
}
