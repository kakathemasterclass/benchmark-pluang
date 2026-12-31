"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import styles from "./start-crypto-futures.module.css";

const TAB_HEADERS = [
  {
    tabNumber: "1.",
    tabTitle: "Beli USDT di Akun Spot",
    tabDescription: "Ketuk tombol ”Beli” di halaman aset Tether untuk mendapatkan USDT dengan spread yang kompetitif.",
  },
  {
    tabNumber: "2.",
    tabTitle: "Tambahkan USDT ke Akun Margin USDT kamu",
    tabDescription: "Buka halaman Saldo dan pilih tab ”Crypto”. Ketuk ”Tambah” dan masukkan jumlah yang ingin kamu pindahkan.",
  },
  {
    tabNumber: "3.",
    tabTitle: "Eksplor kontrak Futures yang tersedia",
    tabDescription: "Pilih kontrak dari halaman Eksplor untuk memulai trading.",
  },
  { tabNumber: "4.", tabTitle: "Mulai trading Futures!", tabDescription: "Masukkan detail dan buat order kamu untuk membuka posisi." },
];

const PANELS = [
  { image: "stepCryptoPerpsId1.webp" },
  { image: "stepCryptoPerpsId2.webp" },
  { image: "stepCryptoPerpsId3.webp" },
  { image: "stepCryptoPerpsId4.webp" },
];

export function StartCryptoFutures() {
  const [active, setActive] = useActiveStep(4);
  const panel = PANELS[active];
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.contentSection}>
          <div className={styles.headingWrapper}>
            <div className={styles.heading}>Cara memulai trading Crypto Futures</div>
          </div>
          {TAB_HEADERS.map((item, index) => (
            <div key={index} className={cn(active === index && styles.tabItemActive, active !== index && styles.tabItem)} onClick={() => setActive(index)}>
              <div className={styles.tabHeader}>
                <span className={styles.tabNumber}>{item.tabNumber}</span>
                <span className={styles.tabTitle}>{item.tabTitle}</span>
              </div>
              {active === index && (<div className={styles.tabDescription}>{item.tabDescription}</div>)}
            </div>
          ))}
        </div>
        <div className={styles.imageSection}>
          <div className={styles.imageWrapper}>
            <PageImage file={panel.image} width={300} height={612} alt="Fitur trading kripto Pluang - Bitcoin, Ethereum, dan lainnya" />
          </div>
        </div>
      </div>
    </div>
  );
}
