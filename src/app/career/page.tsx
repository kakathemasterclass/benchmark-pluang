import type { Metadata } from "next";
import { CareerPage } from "@/components/sites/pluang/pages/career";

export const metadata: Metadata = {
  title: "Karir di Pluang – Bergabunglah Bersama Kami",
  description: "Bergabung dengan misi Pluang untuk memudahkan investasi bagi lebih banyak orang. Kami membantu jutaan orang Indonesia mencapai tujuan finansial melalui teknologi inovatif dan platform yang user-friendly.",
};

export default function Page() {
  return <CareerPage />;
}
