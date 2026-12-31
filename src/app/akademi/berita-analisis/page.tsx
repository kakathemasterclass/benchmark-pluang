import type { Metadata } from "next";
import { AkademiBeritaAnalisisPage } from "@/components/sites/pluang/pages/akademi-berita-analisis";

export const metadata: Metadata = {
  title: "Berita dan Analisis Pluang | Berita Pasar dan Tips Investasi",
  description: "Simak berita pasar hari ini dan informasi seputar investasi melalui artikel komprehensif, lengkap, dan mudah dipahami di rubrik berita dan analisis Blog Pluang.",
};

export default function Page() {
  return <AkademiBeritaAnalisisPage />;
}
