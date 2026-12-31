import type { Metadata } from "next";
import { DailyDigestPage } from "@/components/sites/pluang/pages/daily-digest";

export const metadata: Metadata = {
  title: "Rangkuman Pasar: IHSG, Saham AS, Kripto & Komoditas | Pluang",
  description: "Rangkuman pasar hari ini dalam satu bacaan singkat: IHSG, saham AS, kripto, dan komoditas seperti emas dan perak, plus angka penting dan penyebabnya.",
};

export default function Page() {
  return <DailyDigestPage />;
}
