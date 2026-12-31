import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./pluang-trading.module.css";

export function PluangTrading2() {
  return (
    <div className={styles.tradingVideo}>
      <div className={styles.tradingVideoInner}>
        <div className={styles.tradingVideoTitle}>Cara menggunakan Pluang Web Trading</div>
        <div className={styles.tradingVideoFrameWrap}>
          <PageImage className="nativeImage" file="youtubeTrading.webp" width={"100%"} height={"200px"} alt="Fitur trading canggih di Pluang" fit="none" />
          <PageLink className={styles.tradingVideoPlayLink} href="https://www.youtube.com/playlist?list=PLp1aD1SxjFRGcJDYZp14kbsDiqvU7N_hI" target="_blank">
            <PageImage className="nativeImage" file="youtubeBtn.webp" width={"100px"} height={"82px"} alt="Informasi trading di platform Pluang" fit="none" />
          </PageLink>
        </div>
      </div>
    </div>
  );
}
