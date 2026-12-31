import type { Metadata } from "next";
import { ReportsImpactReportPage } from "@/components/sites/pluang/pages/reports-impact-report";

export const metadata: Metadata = {
  title: "Laporan Dampak Pluang 2025. Satu Pluang, Jutaan Jejak.",
  description: "Laporan Dampak Pluang 2025 menyoroti perjalanan 12 juta investor Indonesia. Dari investasi aset kripto, saham global, reksadana, hingga emas, setiap langkah kecil menciptakan dampak nyata dan kontribusi bagi masa depan finansial dan ekonomi Indonesia #BukaPluangmu",
};

export default function Page() {
  return <ReportsImpactReportPage />;
}
