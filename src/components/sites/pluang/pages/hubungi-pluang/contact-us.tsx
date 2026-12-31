"use client";

import { APP_URL } from "../../links";
import { useOpenDownload } from "../../shared/download-dialog";
import { PageImage } from "../../shared/page-image";
import styles from "./contact-us.module.css";

const CARD_ITEMS: { image: string; cardTitle: string; cardDescription: string; linkText: string; href: string; inApp?: boolean }[] = [
  {
    image: "emailIcon.webp",
    cardTitle: "Email (24/7)",
    cardDescription: "Email Pluang Care di tanya@pluang.com untuk informasi lebih lanjut tentang produk atau layanan Pluang.",
    linkText: "Email",
    href: "mailto:tanya@pluang.com",
  },
  {
    image: "liveChatIcon.webp",
    cardTitle: "Live Chat (24/7)",
    cardDescription: "Interaksi langsung dengan live agent Pluang Care melalui Live Chat di aplikasi Pluang.",
    linkText: "Live Chat",
    href: APP_URL,
    inApp: true,
  },
  {
    image: "callCenterIcon.webp",
    cardTitle: "Call Center",
    cardDescription: "Hubungi Pluang Care di nomor (021) 8063 0065 (Senin–Jumat pada 09.00–18.00 WIB, kecuali hari libur).",
    linkText: "Telepon",
    href: "tel:02180630065",
  },
];

export function ContactUs() {
  const openDownload = useOpenDownload();

  return (
    <div className="body-container">
      <div className={styles.contentSection}>
        <div className={styles.headerSection}>
          <span className={styles.heading}>Hubungi Kami</span>
          <span className={styles.subheading}>Butuh bantuan atau ada saran untuk kami? Silakan hubungi kami melalui saluran komunikasi berikut:</span>
        </div>
        <div className={styles.cardsSection}>
          <div className={styles.cardsGrid}>
            {CARD_ITEMS.map((item) => (
              <a
                key={item.cardTitle}
                className={styles.cardItem}
                href={item.href}
                // Live chat lives in the app: phones go to the store, wider screens get the QR code.
                onClick={(event) => {
                  if (!item.inApp || window.matchMedia("(max-width: 600px)").matches) return;
                  event.preventDefault();
                  openDownload();
                }}
              >
                <div className={styles.cardBox}>
                  <div className={styles.cardContent}>
                    <div className={styles.cardHeader}>
                      <PageImage className={styles.cardIcon} file={item.image} fit="none" />
                      <span className={styles.cardTitle}>{item.cardTitle}</span>
                    </div>
                    <span className={styles.cardDescription}>{item.cardDescription}</span>
                  </div>
                  <div className={styles.cardActionDesktop}>
                    <span className={styles.linkText}>{item.linkText}</span>
                    <PageImage className={styles.arrowIcon} file="rightArrowPurple.webp" width={16} height={16} alt="Lanjutkan di Pluang - eksplorasi investasi" />
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className={styles.consumerProtection}>
            <span className={styles.protectionTitle}>Direktorat Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan Republik Indonesia</span>
            <span className={styles.protectionNumber}>WhatsApp: 0853 1111 1010</span>
          </div>
        </div>
      </div>
    </div>
  );
}
