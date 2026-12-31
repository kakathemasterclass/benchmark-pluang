import { ClickThrough } from "../../shared/click-through";
import { PageShell } from "../../shared/page-shell";
import { AllAssets } from "./all-assets";
import { AllAssets2 } from "./all-assets2";
import { AllAssets3 } from "./all-assets3";

const SEO = [
  { text: "Jelajahi semua instrumen investasi dalam satu platform, mulai dari crypto, saham Amerika, ETF, options, saham Indonesia, reksa dana, hingga logam mulia. Cek harga terbaru dan pantau pergerakan pasar real-time di Pluang." },
  { text: "Lihat daftar lengkap aset investasi berdasarkan perubahan harga, volume trading, market cap, kinerja reksa dana, dan tren pasar. Temukan aset yang sedang naik, turun, dan paling dicari di Indonesia hari ini." },
  { text: "Temukan peluang investasi terbaik dengan data real-time, grafik pasar, tren crypto, saham, reksa dana, dan logam mulia Indonesia, serta analisis pergerakan harga untuk keputusan yang lebih cerdas." },
];

export function ExplorePage() {
  return (
    <PageShell theme="solid" seo={SEO}>
      <AllAssets />
      <AllAssets2 />
      <ClickThrough area="tbody tr" link="td:first-child a">
        <AllAssets3 />
      </ClickThrough>
    </PageShell>
  );
}
