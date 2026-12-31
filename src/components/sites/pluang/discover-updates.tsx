"use client";

import { useRef } from "react";
import { AssetImage } from "./asset-image";
import { SliderCaretIcon } from "./icons";
import { PageLink } from "./shared/page-link";
import styles from "./discover.module.css";

const UPDATES = [
  { title: "Platform Agentic Trading Pertama di Indonesia", description: "Hubungkan Claude, ChatGPT, atau AI pilihanmu ke akun Pluang. Riset, tes strategi, dan trading — semua dalam kendalimu.", action: "Dapatkan Akses Awal", file: "pluangAgentic.webp", path: "/fitur/agentic-trading" },
  { title: "Saham Indonesia Telah Hadir!", description: "Akses 950+ Saham Indonesia di aplikasi Pluang. Mulai investasi BBCA, BBRI, GOTO, dan saham lokal lainnya!", action: "Trading sekarang", file: "indoDiscover.webp", path: "/produk/saham-indonesia" },
  { title: "Crypto Futures Sudah Tersedia", description: "Aman & berlisensi! #BukaPluang maksimalkan trading dengan 25x Leverage sekarang.", action: "Trading sekarang", file: "cryptoAvailDiscover.webp", path: "/produk/futures-kripto" },
  { title: "Options Trading Pertama di Indonesia Telah Hadir", description: "Sudah tersedia di aplikasi Pluang! Maksimalkan peluang apa pun saat market naik atau turun.", action: "Trading sekarang", file: "stockOptionDiscover.webp", path: "/produk/options-trading" },
  { title: "Cuan s.d 3,38% p.a., coba USD Yield sekarang!", description: "BARU di Pluang: Paket Investasi Tanpa Sulit! Top up USD sekarang, dapatkan yield kompetitif tanpa minimum deposit & lock in period.", action: "Lihat selengkapnya", file: "yieldExpDiscover.webp", path: "/blog/news-analysis/usd-yield-hadir-di-pluang" },
  { title: "Jelajahi Saham Pilihan Analis", description: "Temukan saham undervalued dari rekomendasi bank investasi terkemuka Wall Street.", action: "Lihat selengkapnya", file: "exploreDiscover.webp", path: "/blog/resource/fitur-analyst-top-picks-pluang" },
  { title: "Leverage: Peluang profit meningkat, daya beli berlipat", description: "Fitur Leverage dapat diaktifkan pada investasi Saham AS, sehingga kamu bisa meningkatkan daya beli 2x lipat dari modal awal.", action: "Lihat selengkapnya", file: "leverageDiscover.webp", path: "/blog/academy/leverage-101" },
  { title: "Pilih dari 650+ Saham AS fraksional asli", description: "Investasi di perusahaan ternama di dunia dan raih potensi keuntungan tertinggi. Produk saham kami di Pluang 100% asli, dan kepemilikan saham secara langsung.", action: "Lihat selengkapnya", file: "usStockDiscover.webp", path: "/blog/resource/500-saham-as-di-pluang" },
];

export function DiscoverUpdates() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: -1 | 1) => scrollerRef.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  const buttons = (
    <>
      <button type="button" aria-label="Sebelumnya" onClick={() => scroll(-1)}>
        <SliderCaretIcon />
      </button>
      <button type="button" aria-label="Berikutnya" onClick={() => scroll(1)}>
        <SliderCaretIcon />
      </button>
    </>
  );

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Baca kabar terbaru dari Pluang</h2>
        <div className={styles.nav}>{buttons}</div>
      </div>
      <div ref={scrollerRef} className={styles.scroller}>
        {UPDATES.map((update) => (
          <PageLink key={update.file} href={update.path} className={styles.card}>
            <AssetImage file={update.file} width={280} height={240} className={styles.media} />
            <span className={styles.name}>{update.title}</span>
            <span className={styles.description}>{update.description}</span>
            <span className={styles.action}>
              {update.action}
              <AssetImage file="arrowRightNeon.webp" width={46} height={33} />
            </span>
          </PageLink>
        ))}
      </div>
      <div className={styles.navMobile}>{buttons}</div>
    </section>
  );
}
