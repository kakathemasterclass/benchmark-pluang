import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import mediaAssetsStyles from "./media-assets.module.css";

export function MediaAssets() {
  return (
    <div className="body-container">
      <div className={mediaAssetsStyles.container}>
        <div className={mediaAssetsStyles.imageWrapper}>
          <PageImage file="mediaIcon.webp" width={207} height={207} alt="Informasi trading di platform Pluang" />
        </div>
        <div className={mediaAssetsStyles.contentWrapper}>
          <div className={mediaAssetsStyles.heading}>Aset Media</div>
          <div className={mediaAssetsStyles.description}>Semua aset media (foto, audio, video, dll.) yang diunduh dari website kami hanya boleh digunakan untuk tujuan editorial.</div>
          <div className={mediaAssetsStyles.buttonContainer}>
            <PageLink href="https://www.dropbox.com/scl/fo/4g0pkt3tyqljt3gfrnnbj/APY8nyTSj0Bn4xCgVAsOFvQ?rlkey=8iogvzo3g962rpp9nosy1inkl&e=1&st=u7rnm56p&dl=0" target="_blank">
              <button className={customButtonStyles.button} type="button">Download</button>
            </PageLink>
          </div>
        </div>
      </div>
    </div>
  );
}
