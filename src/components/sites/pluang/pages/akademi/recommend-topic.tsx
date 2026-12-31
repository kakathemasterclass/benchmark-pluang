import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import recommendTopicStyles from "./recommend-topic.module.css";
import recommendedTagStyles from "../../shared/styles/recommended-tag.module.css";

export function RecommendTopic() {
  return (
    <div className={cn("main-container", recommendTopicStyles.container)}>
      <div className={recommendTopicStyles.titleWrapper}>
        <div className={recommendTopicStyles.title}>Rekomendasi Topik</div>
      </div>
      <PageLink className={cn(linkStyles.link, recommendedTagStyles.tagLink)} href="/akademi/tags/saham AS weekly">saham AS weekly</PageLink>
      <PageLink className={cn(linkStyles.link, recommendedTagStyles.tagLink)} href="/akademi/tags/crypto">crypto</PageLink>
    </div>
  );
}
