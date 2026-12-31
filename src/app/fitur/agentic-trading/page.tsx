import type { Metadata } from "next";
import { FiturAgenticTradingPage } from "@/components/sites/pluang/pages/fitur-agentic-trading";

export const metadata: Metadata = {
  title: "Pluang Agentic Trading: Analisis Portofolio & Trading AI",
  description: "Trading dan analisis portofolio dengan AI. Hubungkan Claude, ChatGPT, atau AI ber-MCP lain ke akun Pluangmu; setiap order butuh persetujuanmu. Segera hadir.",
};

export default function Page() {
  return <FiturAgenticTradingPage />;
}
