"use client";

import { useState, type ComponentProps } from "react";
import { APP_URL } from "../links";
import { Modal } from "./modal";
import { PageImage } from "./page-image";
import styles from "./qr-download.module.css";

/** Button for things only Pluang's app can do: opens the QR code for downloading it. */
export function QrDownloadButton(props: Omit<ComponentProps<"button">, "type" | "onClick">) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} {...props} />
      <Modal open={open} onClose={() => setOpen(false)} label="Pindai QR untuk Download Pluang">
        <div className={styles.content}>
          <div className={styles.title}>Pindai QR untuk Download Pluang</div>
          <div>
            <div className={styles.code}>
              <PageImage file="qrcode.webp" width={240} height={240} alt="Kode QR download aplikasi Pluang" />
            </div>
            <div className={styles.text}>Fitur ini hanya tersedia di aplikasi Pluang. Download aplikasi Pluang sekarang!</div>
            <div className={styles.stores}>
              <a href={APP_URL} target="_blank" rel="noreferrer">
                <PageImage file="badge-playstore.webp" width={160} height={74} alt="Temukan di Google Play" />
              </a>
              <a href={APP_URL} target="_blank" rel="noreferrer">
                <PageImage file="badge-appstore.webp" width={160} height={74} alt="Download di App Store" />
              </a>
            </div>
          </div>
          <div className={styles.download}>
            <a href={APP_URL} target="_blank" rel="noreferrer">Download</a>
          </div>
        </div>
      </Modal>
    </>
  );
}
