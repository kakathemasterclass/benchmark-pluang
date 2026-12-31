import { PageLink } from "../../shared/page-link";
import styles from "./compare-page.module.css";

export function Compare() {
  return (
    <nav className={styles.crumb} aria-label="Bandingkan">
      <span>
        <PageLink href="/">Beranda</PageLink>
        <span className={styles.crumbSep}>{" / "}</span>
      </span>
      <b aria-current="page">Bandingkan</b>
    </nav>
  );
}
