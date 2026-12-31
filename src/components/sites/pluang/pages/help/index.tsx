import { PageShell } from "../../shared/page-shell";
import { AnnouncementStrip } from "./announcement-strip";
import { Help } from "./help";
import styles from "./help-page.module.css";

export function HelpPage() {
  return (
    <PageShell theme="solid" widget={false}>
      <div className={styles.helpPage}>
        <AnnouncementStrip />
        <Help />
      </div>
    </PageShell>
  );
}
