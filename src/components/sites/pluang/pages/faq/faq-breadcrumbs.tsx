"use client";

import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { useHash } from "../../shared/use-hash";
import { FAQ_TOPICS } from "./faq-topics-data";
import styles from "./faq-breadcrumbs.module.css";
import hubStyles from "./faq-topics-hub.module.css";

export function FaqBreadcrumbs() {
  const hash = useHash();
  const topic = FAQ_TOPICS.find((item) => item.id === hash);

  return (
    <nav className={cn(styles.breadcrumbRow, styles.refined, hubStyles.breadcrumbs)} aria-label="Breadcrumb">
      <span><PageLink href="/">Home</PageLink><span className={styles.sep}>/</span></span>
      <span><span className={styles.currentCrumb}>{topic ? `FAQ - ${topic.name}` : "FAQ"}</span></span>
    </nav>
  );
}
