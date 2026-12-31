import type { Metadata } from "next";
import { ComparePage } from "@/components/sites/pluang/pages/compare";

export const metadata: Metadata = {
  title: "Bandingkan Crypto, Saham AS & Saham Indonesia Berdampingan | Pluang",
  description: "Bandingkan dua aset apa pun secara berdampingan — harga real-time, kinerja, statistik utama, teknikal, dan insight Aura AI untuk crypto, saham AS, dan saham Indonesia di Pluang.",
};

export default function Page() {
  return <ComparePage />;
}
