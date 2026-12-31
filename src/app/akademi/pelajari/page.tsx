import type { Metadata } from "next";
import { AkademiPelajariPage } from "@/components/sites/pluang/pages/akademi-pelajari";

export const metadata: Metadata = {
  title: "Akademi Pluang | Belajar Dasar Investasi Bagi Investor Pemula",
  description: "Sarana belajar dasar-dasar investasi crypto, saham, reksa dana, emas, dan analisis teknikal. Didedikasikan baik untuk investor pemula maupun investor berpengalaman.",
};

export default function Page() {
  return <AkademiPelajariPage />;
}
