"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageLink } from "../../shared/page-link";
import { AnnouncementStripChevronIcon, AnnouncementStripCloseIcon, AnnouncementStripIcon } from "./icons";
import styles from "./announcement-strip.module.css";

const ANNOUNCEMENT_STRIP_INNERS = [
  {
    announcementStripText: "Hi Sobat Cuan, saat ini Pluang belum menyediakan CS via WhatsApp. Jika butuh bantuan, silakan hubungi kami melalui email tanya@pluang.com, live chat di aplikasi Pluang, atau telepon ke (021) 8063 0065.",
  },
  {
    announcementStripText: "Pastikan aplikasi Pluang kamu sudah versi terbaru. Untuk pengguna iOS, versi 7.7.1 kini tersedia di App Store agar percakapan dengan Pluang Care berjalan lebih nyaman.",
  },
];

export function AnnouncementStrip() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    <aside className={cn(styles.announcementStrip, styles.isCarousel)} aria-roledescription="carousel" aria-label="Pemberitahuan">
      <Carousel options={{ perMove: 1, arrows: false, autoplay: true, type: "fade", gap: "1rem", speed: 400, pauseOnFocus: true, perPage: 1, interval: 6000, pagination: true }}>
        <CarouselSlide>
          <PageLink className={cn(styles.announcementStripInner, styles.isLink)} href="/faq/other-issues-general/about-pluang-general/penyesuaian-layanan-libur-natal-dan-tahun-baru-2026" style={{ backgroundColor: "rgb(165, 253, 175)", color: "rgb(15, 23, 42)" }} target="_blank">
            <span className={styles.announcementStripIcon}><AnnouncementStripIcon /></span>
            <span className={styles.announcementStripText}>Hi Sobat Cuan! Pada 31 Des 2026-4 Jan 2027, akan terdapat penyesuaian transaksi untuk beberapa produk investasi, top up, dan penarikan dana. Cek detailnya di sini!</span>
            <span className={styles.announcementStripChevron}><AnnouncementStripChevronIcon /></span>
          </PageLink>
        </CarouselSlide>
        {ANNOUNCEMENT_STRIP_INNERS.map((item, index) => (
          <CarouselSlide key={index}>
            <div className={styles.announcementStripInner} style={{ backgroundColor: "rgb(254, 249, 195)", color: "rgb(15, 23, 42)" }}>
              <span className={styles.announcementStripIcon}><AnnouncementStripIcon /></span>
              <span className={styles.announcementStripText}>{item.announcementStripText}</span>
            </div>
          </CarouselSlide>
        ))}
      </Carousel>
      <button className={styles.announcementStripClose} type="button" aria-label="Tutup pemberitahuan" onClick={() => setClosed(true)}><AnnouncementStripCloseIcon /></button>
    </aside>
  );
}
