"use client";

import { cn } from "@/lib/utils";
import { APP_URL } from "../../links";
import { Modal } from "../../shared/modal";
import { PAGE_ASSETS, PageImage } from "../../shared/page-image";
import type { ImpactCardData } from "./impact-card";
import { SaveIcon, TikTokIcon, WhatsAppIcon } from "./share-icons";
import impactStyles from "./millions-impact.module.css";
import styles from "./share-impact-dialog.module.css";

interface ShareImpactDialogProps {
  card: ImpactCardData;
  tab: string;
  shareId: string;
  smallNumber: boolean;
  open: boolean;
  onClose: () => void;
}

/** Preview of the share image with links to save it or send it on. */
export function ShareImpactDialog({ card, tab, shareId, smallNumber, open, onClose }: ShareImpactDialogProps) {
  // Shared messages carry Pluang's own public address of the image.
  const message = encodeURIComponent(`${card.title.trim()} https://image-cdn.pluang.com/web/graphics/${shareId}-id.webp`);

  return (
    <Modal open={open} onClose={onClose} label="Bagikan">
      <div className={styles.title}>Bagikan</div>
      <div className={styles.shareContent}>
        <div className={impactStyles.shareBox}>
          <div className={impactStyles.containWrapper}>
            <div className={impactStyles.impactBox}>
              <div className={cn(impactStyles.percentage, smallNumber && impactStyles.indoPercentage)}>{card.percentage}</div>
              <div className={impactStyles.percentageDes}>{card.text}</div>
              <PageImage file={card.image} width={120} height={120} alt="" />
            </div>
            <a className={cn(impactStyles.bukaBtn, styles.open)} href={APP_URL} target="_blank" rel="noreferrer">#BukaPluang Sekarang</a>
          </div>
          <div className={impactStyles.modalFooter}>
            <div className={impactStyles.footerLogo}>
              <PageImage file="pluangWhiteLogo.webp" width={60} height={18} alt="Pluang" />
            </div>
            <div className={impactStyles.footerText}>Jutaan Jejak untuk <span>{tab}</span></div>
          </div>
        </div>
      </div>
      <div className={styles.ctaHolder}>
        <a className={styles.cta} href={`${PAGE_ASSETS}/impact-share-${shareId}.webp`} download="impactReport.webp">
          <SaveIcon />
          <div className={styles.ctaText}>Simpan Foto</div>
        </a>
        <a className={styles.cta} href={`https://www.tiktok.com/share?text=${message}`} target="_blank" rel="noreferrer">
          <TikTokIcon />
          <div className={styles.ctaText}>TikTok</div>
        </a>
        <a className={styles.cta} href={`https://api.whatsapp.com/send?text=${message}`} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          <div className={styles.ctaText}>WhatsApp</div>
        </a>
      </div>
    </Modal>
  );
}
