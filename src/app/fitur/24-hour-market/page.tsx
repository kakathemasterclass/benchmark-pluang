import type { Metadata } from "next";
import { Fitur24HourMarketPage } from "@/components/sites/pluang/pages/fitur-24-hour-market";

export const metadata: Metadata = {
  title: "Trading Saham AS & ETF 24 Jam | Pertama di Indonesia | Pluang",
  description: "Rasakan trading Saham AS dan ETF 24 jam pertama di Indonesia. Trading 650+ Saham AS kapan saja dengan Pluang dan reaktif terhadap berita pasar global.",
};

export default function Page() {
  return <Fitur24HourMarketPage />;
}
