import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { SplitCardActionIcon } from "./icons";
import styles from "./pro-feature.module.css";

const SPLIT_CONTAINERS: { className?: string; splitCardTitle: string; splitCardDescription: string; href: string; image: string }[] = [
  {
    splitCardTitle: "Advanced Order",
    splitCardDescription: "Eksekusi strategi trading kamu secara akurat melalui Limit, Stop, dan Stop-Limit Order. Cegah kerugian akibat slippage dengan mudah. Buat order kamu secara cepat dengan menonaktifkan halaman konfirmasi. Tersedia untuk Crypto dan Saham AS.",
    href: "https://pluang.onelink.me/jTjO/dewl5fq7",
    image: "advOrderImage.webp",
  },
  {
    className: styles.splitCardReverse,
    splitCardTitle: "Order Book Crypto",
    splitCardDescription: "Dapatkan akses terhadap market depth, evaluasi likuiditas setiap aset, dan kumpulkan informasi mengenai demand dan supply pasar saat ini.",
    href: "https://pluang.onelink.me/jTjO/dewl5fq7",
    image: "orderImage.webp",
  },
  {
    splitCardTitle: "Watchlist & Screener",
    splitCardDescription: "Pantau aset favorit kamu dengan Watchlist. Buat beberapa daftar atau gunakan screener yang ada seperti Top Gainers.",
    href: "https://pluang.onelink.me/jTjO/087bi8re",
    image: "watchListImage.webp",
  },
];

export function ProFeature() {
  return (
    <section className={styles.splitBanner} style={{ backgroundImage: "url(\"/sites/pluang/pages/proBlurBackgriund.webp\")" }}>
      <div className={styles.splitTitleWrap}>
        <div className={styles.splitTitle}>Pro Features</div>
      </div>
      {SPLIT_CONTAINERS.map((item, index) => (
        <div key={index} className={styles.splitContainer}>
          <div className={cn(styles.splitCard, item.className)}>
            <div className={styles.splitContent}>
              <div className={styles.splitCardTitle}>{item.splitCardTitle}</div>
              <div className={styles.splitCardDescription}>{item.splitCardDescription}</div>
              <PageLink className={styles.splitCardAction} href={item.href}>Coba Sekarang<SplitCardActionIcon style={{ display: "block" }} /></PageLink>
            </div>
            <div className={styles.splitCardImage}>
              <PageImage file={item.image} width={280} height={100} alt="Kartu fitur investasi Pluang" />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
