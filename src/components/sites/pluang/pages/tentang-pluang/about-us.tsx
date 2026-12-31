import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import aboutUsStyles from "./about-us.module.css";
import referFriendStyles from "./refer-friend.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";

export function AboutUs() {
  return (
    <div className={aboutUsStyles.referral}>
      <div className={referFriendStyles.container}>
        <div className={referFriendStyles.outerItem}>
          <div className={referFriendStyles.maxWidthContainer}>
            <div className={referFriendStyles.innerContainer}>
              <div className={referFriendStyles.imageItem}>
                <PageImage className={referFriendStyles.image} file="ReferralRewardNewGreen.webp" width={300} height={190} alt="Pendiri Pluang - tim kepemimpinan platform trading teratas" />
              </div>
              <div className={referFriendStyles.contentItem}>
                <div className={referFriendStyles.contentWrapper}>
                  <span className={referFriendStyles.title}>Undang teman dan dapatkan hadiahnya!</span>
                  <span className={referFriendStyles.description}>Undang temanmu untuk bergabung ke Pluang, dan raih hadiah bersama!</span>
                  <PageLink href="https://pluang.onelink.me/jTjO/ovjq2rmo">
                    <button className={cn(customButtonStyles.button, referFriendStyles.button)} type="button">Pelajari Lebih Lanjut</button>
                  </PageLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
