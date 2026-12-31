import type { Metadata } from "next";
import { PluangPlusPage } from "@/components/sites/pluang/pages/pluang-plus";

export const metadata: Metadata = {
  title: "Pluang Plus – Trading Supercharged",
  description: "Pluang Plus memungkinkan trading lebih cepat dan cerdas hanya dengan 3 ketukan. Cari tahu lebih lanjut di Pluang.",
};

export default function Page() {
  return <PluangPlusPage />;
}
