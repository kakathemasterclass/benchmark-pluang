import type { Metadata } from "next";
import { FiturRecurringPage } from "@/components/sites/pluang/pages/fitur-recurring";

export const metadata: Metadata = {
  title: "Investasi Otomatis di Pluang – Capai Tujuan Finansialmu",
  description: "Atur investasi rutin di aset favorit Anda dengan mudah. Praktikkan metode dollar-cost averaging hanya di Pluang.",
};

export default function Page() {
  return <FiturRecurringPage />;
}
