import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./passive-reward.module.css";

export function PassiveReward() {
  return (
    <div className={styles.passiveRewardSection}>
      <div className={cn("hide-small-block", styles.ellipseBg)} aria-hidden={true}>
        <PageImage className={styles.ellipseBgImage} file="ellipse-top-bg.webp" width={1440} height={784} alt="Ellipse Top BG" />
      </div>
      <div className={cn("show-small", styles.ellipseBg)} aria-hidden={true}>
        <PageImage className={styles.ellipseBgImage} file="ellipse-top-bg-mobile.webp" width={360} height={669} alt="Ellipse Top BG Mobile" />
      </div>
      <div className="body-container">
        <div className={styles.passiveRewardContainer}>
          <div className={styles.passiveRewardTitle}>Reward otomatis dari aset crypto milikmu</div>
          <div className={styles.passiveRewardDescription}>Dengan Staking, kamu bisa mendapatkan reward hanya dengan mengunci aset, mirip dengan sistem bunga pada deposit.</div>
          <div className={styles.passiveRewardImage}>
            <PageImage file="staking-rewards.webp" width={400} height={500} alt="Dengan Staking, kamu bisa mendapatkan reward hanya dengan mengunci aset, mirip dengan sistem bunga pada deposit." />
          </div>
          <div className={styles.passiveRewardContent}>
            <div className={styles.passiveRewardFooter}>Semua data yang ditampilkan hanya bersifat ilustratif.</div>
            <div className={styles.linearGradientBottom} />
          </div>
        </div>
      </div>
    </div>
  );
}
