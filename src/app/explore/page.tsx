import type { Metadata } from "next";
import { ExplorePage } from "@/components/sites/pluang/pages/explore";

export const metadata: Metadata = {
  title: "Daftar Aset Investasi Harga dan Tren Pasar Saham AS, Saham Indonesia, Kripto, Emas dan Perak Hari Ini | Pluang",
  description: "Pantau harga real-time, top mover, dan tren pasar untuk kripto, saham AS & Indonesia, emas, dan reksa dana. Lihat pergerakan dan ambil keputusan investasi yang tepat.",
};

export default function Page() {
  return <ExplorePage />;
}
