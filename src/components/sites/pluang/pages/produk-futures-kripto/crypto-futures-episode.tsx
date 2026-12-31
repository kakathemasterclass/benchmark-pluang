import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./crypto-futures-episode.module.css";

export function CryptoFuturesEpisode() {
  return (
    <div className={cn("body-container", styles.futuresEpisodeContainer)}>
      <PageLink href="https://www.youtube.com/watch?v=6u-Bq0Bcx2s" target="_blank">
        <PageImage file="videoThumbFutures.webp" width={802} height={450} alt="Platform Pluang - investasi kripto, saham, dan emas" />
      </PageLink>
    </div>
  );
}
