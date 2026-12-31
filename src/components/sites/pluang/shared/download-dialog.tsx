"use client";

import { createContext, use, useCallback, useRef, type ReactNode, type Ref } from "react";
import { AssetImage } from "../asset-image";
import { APP_URL } from "../links";
import styles from "../super-app.module.css";

const STORES = [
  { label: "Dapatkan di Google Play", top: 429 },
  { label: "Download di App Store", top: 489 },
];

export function DownloadDialog({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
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
      <button type="button" className={styles.close} aria-label="Tutup" onClick={(event) => event.currentTarget.closest("dialog")?.close()}>
        <AssetImage file="close.webp" width={67} height={67} />
      </button>
    </dialog>
  );
}

const OpenDownload = createContext<() => void>(() => {});

export const useOpenDownload = () => use(OpenDownload);

/** One download dialog per page, opened by any DownloadButton inside it. */
export function DownloadDialogProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useCallback(() => dialog.current?.showModal(), []);
  return (
    <OpenDownload value={open}>
      {children}
      <DownloadDialog ref={dialog} />
    </OpenDownload>
  );
}
