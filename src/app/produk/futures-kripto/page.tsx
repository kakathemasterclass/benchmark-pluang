import type { Metadata } from "next";
import { ProdukFuturesKriptoPage } from "@/components/sites/pluang/pages/produk-futures-kripto";

export const metadata: Metadata = {
  title: "Pluang Crypto Futures – Trading dengan Leverage 25x",
  description: "Trading futures kripto dengan leverage 25x dan short market kapan saja. Maksimalkan potensi trading Anda.",
};

export default function Page() {
  return <ProdukFuturesKriptoPage />;
}
