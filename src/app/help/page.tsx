import type { Metadata } from "next";
import { HelpPage } from "@/components/sites/pluang/pages/help";

export const metadata: Metadata = {
  title: "Bantuan & Dukungan | Pluang",
  description: "Dapatkan bantuan untuk akun Pluang, verifikasi KYC, trading, dan lainnya. Telusuri topik dukungan kami atau cari jawaban.",
};

export default function Page() {
  return <HelpPage />;
}
