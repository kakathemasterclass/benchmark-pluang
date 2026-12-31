import type { Metadata } from "next";
import { HubungiPluangPage } from "@/components/sites/pluang/pages/hubungi-pluang";

export const metadata: Metadata = {
  title: "Hubungi Pluang – Bantuan & Support",
  description: "Dapatkan bantuan dengan akun Pluang, pertanyaan trading, atau panduan investasi. Tim customer support kami tersedia via email, live chat, dan telepon untuk membantu Anda dengan pertanyaan apapun.",
};

export default function Page() {
  return <HubungiPluangPage />;
}
