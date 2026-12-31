"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ButtonArrowIcon, CheckLargeIcon } from "./icons";
import { APP_URL } from "./links";
import styles from "./super-app.module.css";

const HIGHLIGHTS = [
  "Mulai dari Rp10.000 — akses 2.000+ aset mulai dari saham, crypto, hingga komoditas",
  "Fitur lengkap dan tools trading untuk berbagai kebutuhan",
  "Berizin dan diawasi oleh OJK, Bappebti, dan Bank Indonesia",
];

const STORES = [
  { label: "Dapatkan di Google Play", top: 429 },
  { label: "Download di App Store", top: 489 },
];

export function SuperApp() {
  const modalRef = useRef<HTMLDialogElement>(null);

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.phone}>
          <AssetImage file="watchlistPhone.webp" width={568} height={692} />
        </div>
        <div className={styles.copy}>
          <h2 className={styles.title}>
            Investasi dan Trading dengan <br />
            Financial Super App Indonesia
          </h2>
          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight}>
                <CheckLargeIcon />
                {highlight}
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <button type="button" className={cn(styles.button, styles.desktopButton)} onClick={() => modalRef.current?.showModal()}>
              Download App
              <ButtonArrowIcon />
            </button>
            <a href={APP_URL} target="_blank" rel="noreferrer" className={cn(styles.button, styles.mobileLink)}>
              Download App
              <ButtonArrowIcon />
            </a>
          </div>
        </div>
      </div>
      <dialog
        ref={modalRef}
        className={styles.modal}
        aria-label="Download aplikasi Pluang"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <AssetImage file="downloadModalFrameNew.webp" width={2500} height={2500} alt="Scan kode QR untuk download aplikasi Pluang" />
        {STORES.map((store) => (
          <a key={store.label} href={APP_URL} target="_blank" rel="noreferrer" className={styles.store} style={{ top: store.top }} aria-label={store.label} />
        ))}
        <button type="button" className={styles.close} aria-label="Tutup" onClick={() => modalRef.current?.close()}>
          <AssetImage file="close.webp" width={67} height={67} />
        </button>
      </dialog>
    </section>
  );
}
