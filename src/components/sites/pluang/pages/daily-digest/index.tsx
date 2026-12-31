import { PageShell } from "../../shared/page-shell";
import { DigestList } from "./digest-list";
import { DigestAside } from "./digest-aside";
import styles from "./daily-digest-page.module.css";

export function DailyDigestPage() {
  return (
    <PageShell theme="solid">
      <div className={styles.page}>
        <div className={styles.row}>
          <DigestList />
          <DigestAside />
        </div>
      </div>
    </PageShell>
  );
}
