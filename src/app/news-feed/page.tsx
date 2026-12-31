import type { Metadata } from "next";
import { NewsFeedPage } from "@/components/sites/pluang/pages/news-feed";

export const metadata: Metadata = {
  title: "Berita Pasar Hari Ini: Saham, Crypto & Emas | Pluang",
  description: "Berita pasar hari ini dengan ringkasan AI dari Pluang: saham Amerika, IHSG, crypto, bitcoin, dan emas dunia dalam satu feed. Diperbarui setiap hari.",
};

export default function Page() {
  return <NewsFeedPage />;
}
