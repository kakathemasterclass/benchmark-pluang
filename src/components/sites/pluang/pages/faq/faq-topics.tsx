"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useHash } from "../../shared/use-hash";
import { FAQ_TOPICS } from "./faq-topics-data";
import { ChevronIcon } from "./icons";
import faqCommonStyles from "./faq-common.module.css";
import faqTopicChipStyles from "./faq-topic-chip.module.css";
import styles from "./faq-cards.module.css";
import hubStyles from "./faq-topics-hub.module.css";

/** Topics whose own name, or some of whose links, hold every word of the query. */
function searchTopics(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return FAQ_TOPICS;
  const matches = (text: string) => words.every((word) => text.toLowerCase().includes(word));
  return FAQ_TOPICS.map((topic) => (matches(topic.name) ? topic : { ...topic, links: topic.links.filter((link) => matches(link.label)) })).filter((topic) => topic.links.length);
}

/** Topic menu and the topics themselves; the menu follows the topic in the address. */
export function FaqTopics({ query }: { query: string }) {
  const hash = useHash();
  const current = FAQ_TOPICS.find((topic) => topic.id === hash) ?? FAQ_TOPICS[0];
  const topics = searchTopics(query);

  return (
    <div className={cn(styles.layoutRow, styles.stickyMobileNav)}>
      <aside className={cn("hide-scrollbar", styles.card, styles.sideCard)}>
        <nav aria-label="FAQ categories">
          <div className={styles.navDesktop}>
            {FAQ_TOPICS.map((topic) => (
              <a key={topic.id} className={styles.navLinkWrap} href={`#${topic.id}`} aria-current={topic === current || undefined}>
                <span className={cn(styles.navLink, topic === current && styles.navLinkActive)}>{topic.name}</span>
              </a>
            ))}
          </div>
          {/* A new key closes the list after a topic is picked. */}
          <details key={current.id} className={styles.navMobile}>
            <summary className={styles.navMobileSummary}>
              <span className={styles.navMobileSummaryLabel}>{current.name}</span>
              <span className={styles.navMobileChevron} aria-hidden={true}><ChevronIcon style={{ display: "block" }} /></span>
            </summary>
            <ul className={styles.navMobileList}>
              {FAQ_TOPICS.map((topic) => (
                <li key={topic.id}>
                  <a className={cn(styles.navMobileLink, topic === current && styles.navMobileLinkActive)} href={`#${topic.id}`}><span>{topic.name}</span></a>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </aside>
      <div className={styles.mainCol}>
        {!topics.length && (
          <section className={cn(styles.card, hubStyles.section)}>
            <h2 className={styles.cardHeading}>Tidak ada topik yang cocok</h2>
            <p>
              Coba kata lain, atau <PageLink href="/faq/search" className={hubStyles.searchLink}>cari di semua artikel Pluang</PageLink>.
            </p>
          </section>
        )}
        {topics.map((topic) => (
          <section key={topic.id} className={cn(styles.card, hubStyles.section)} id={topic.id}>
            <h2 className={styles.cardHeading}>{topic.name}</h2>
            <div className={hubStyles.l2Grid}>
              {topic.links.map((link) => (
                <PageLink key={link.href} className={faqTopicChipStyles.chipLink} href={link.href}>
                  <span className={faqCommonStyles.chipL2Card}>
                    <PageImage className={faqTopicChipStyles.chipIcon} file={link.image} width={24} height={24} fit="none" />
                    <span className={faqTopicChipStyles.chipLabel}>{link.label}</span>
                  </span>
                </PageLink>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
