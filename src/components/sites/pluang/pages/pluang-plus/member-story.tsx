import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import styles from "./member-story.module.css";

export function MemberStory() {
  return (
    <div className={styles.memberStoryRoot} id="plusInspire">
      <div className={styles.decorativeLine}>
        <PageImage file="greenLineInspire.webp" width={460} height={746} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </div>
      <div className={styles.shapeBox}>
        <div className={styles.imageBox}>
          <div className={cn("body-container", styles.containerWrapper)}>
            <div className={styles.headingText}>Tingkatkan pengalaman trading kamu dengan fitur terbaru!</div>
            <div className={styles.videoContainer}>
              <div className={styles.videoWrapper}>
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/yjLWIrRpmxM?si=cSDf4uLmXM4MEPW6" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
