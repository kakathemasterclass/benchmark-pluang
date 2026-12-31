import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./video-section.module.css";

export function VideoSection() {
  return (
    <div className={cn("body-container", styles.videoContainer)}>
      <div className={styles.videoSection}>
        <PageLink className={styles.video} href="https://youtu.be/h0TZb1vMlcw" target="_blank">
          <PageImage file="auraYoutubeImage.webp" width={750} height={476} alt="Aura AI dengan tombol putar YouTube di atasnya" />
        </PageLink>
      </div>
    </div>
  );
}
