import type { Metadata } from "next";
import { FaqPage } from "@/components/sites/pluang/pages/faq";

export const metadata: Metadata = {
  title: "FAQ Pluang: Pertanyaan yang Sering Diajukan",
  description: "Temukan jawaban pertanyaan yang sering diajukan seputar akun, transaksi, kripto, saham, emas, dan reksa dana. Telusuri FAQ Pluang berdasarkan topik.",
};

export default function Page() {
  return <FaqPage />;
}
