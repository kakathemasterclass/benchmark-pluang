import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { LogoMarquee } from "./logo-marquee";
import styles from "./awards-partners.module.css";

const AWARD_WIDTHS = [182, 246, 180, 180, 180, 114, 180];

export function AwardsPartners() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.row}>
          <h2 className={styles.title}>Media dan Penghargaan</h2>
          <LogoMarquee className={styles.logos}>
            {AWARD_WIDTHS.map((width, index) => (
              <AssetImage key={index} file={`awardMedia${index + 1}.webp`} width={width} height={100} alt="Penghargaan media untuk Pluang" />
            ))}
          </LogoMarquee>
        </div>
        <div className={styles.row}>
          <h2 className={styles.title}>Mitra Kami</h2>
          <div className={cn(styles.logos, styles.partners)}>
            <AssetImage file="partnersPluang1.webp" width={182} height={100} alt="Logo Gojek" />
            <AssetImage file="partnersPluang2.webp" width={182} height={100} alt="Logo Dana" />
          </div>
        </div>
      </div>
    </section>
  );
}
