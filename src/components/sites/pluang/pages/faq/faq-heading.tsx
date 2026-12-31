import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import { ChevronIcon, GlyphIcon } from "./icons";
import searchStyles from "./faq-search-bar.module.css";
import searchLinkStyles from "./faq-search-link.module.css";
import styles from "./faq-cards.module.css";
import hubStyles from "./faq-topics-hub.module.css";

const PLACEHOLDER = 'Cari di FAQ, misal: "Bagaimana cara top up?"';

interface FaqHeadingProps {
  query: string;
  onSearch: (query: string) => void;
}

export function FaqHeading({ query, onSearch }: FaqHeadingProps) {
  return (
    <div className={styles.headRow}>
      <h1 className={cn(styles.h1, hubStyles.title)}>FAQ Pluang: Pertanyaan yang Sering Diajukan</h1>
      <div className={styles.headSearch}>
        <div className={searchStyles.shell}>
          <form className={searchStyles.form} role="search" onSubmit={(event) => event.preventDefault()}>
            <div className={searchStyles.left}>
              <span className={searchStyles.icon} aria-hidden={true}><GlyphIcon style={{ display: "block" }} /></span>
              <input className={searchStyles.input} type="search" placeholder={PLACEHOLDER} aria-label={PLACEHOLDER} inputMode="search" enterKeyHint="search" value={query} onChange={(event) => onSearch(event.target.value)} />
            </div>
            <div className={searchStyles.right}>
              <PageLink href="/faq/search">
                <span className={searchLinkStyles.link}>
                  Cari semua artikel
                  <span className={searchLinkStyles.chevron} aria-hidden={true}><ChevronIcon style={{ display: "block" }} /></span>
                </span>
              </PageLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
