import type { Metadata } from "next";
import { AkademiPage } from "@/components/sites/pluang/pages/akademi";

export const metadata: Metadata = {
  title: "Blog Pluang | Tips dan Informasi Seputar Investasi dan Keuangan",
  description: "Ketahui dan pelajari tips investasi saham, emas, crypto, dan reksa dana serta informasi dan kabar pasar hari ini melalui analisis dan artikel terbaik di Blog Pluang.",
};

export default function Page() {
  return <AkademiPage />;
}
