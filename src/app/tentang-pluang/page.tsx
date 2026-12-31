import type { Metadata } from "next";
import { TentangPluangPage } from "@/components/sites/pluang/pages/tentang-pluang";

export const metadata: Metadata = {
  title: "Tentang Pluang – Platform Investasi Online",
  description: "Pluang adalah platform investasi online terdepan di Indonesia yang memudahkan investasi untuk semua orang. Pelajari misi kami untuk demokratisasi penciptaan kekayaan melalui crypto, saham, emas, dan reksa dana.",
};

export default function Page() {
  return <TentangPluangPage />;
}
