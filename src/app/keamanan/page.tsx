import type { Metadata } from "next";
import { KeamananPage } from "@/components/sites/pluang/pages/keamanan";

export const metadata: Metadata = {
  title: "Pluang – Mengutamakan Keamanan Investasi Anda",
  description: "Produk Pluang memiliki izin resmi dari BAPPEBTI atau OJK. Investasi aman dan terpercaya hanya di Pluang.",
};

export default function Page() {
  return <KeamananPage />;
}
