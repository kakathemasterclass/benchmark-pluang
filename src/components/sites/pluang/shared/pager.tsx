import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PAGE_ASSETS } from "./page-image";
import { PageLink } from "./page-link";
import linkStyles from "./styles/link.module.css";
import styles from "./styles/custom-pagination.module.css";

interface PagerProps {
  page: number;
  pages: number;
  /** Pages kept in this app. Without it the pager links out through `href`. */
  onSelect?: (page: number) => void;
  href?: (page: number) => string;
}

const ICONS = {
  "--double-right-icon": `url("${PAGE_ASSETS}/chevrons-right.webp")`,
  "--right-icon": `url("${PAGE_ASSETS}/chevron-right.webp")`,
} as CSSProperties;

/** First page, last page and a window of four around the current one; null marks a gap. */
function pageNumbers(page: number, pages: number): (number | null)[] {
  if (pages === 1) return [];
  const start = Math.max(1, Math.min(page - 2, pages - 3));
  const end = Math.min(pages, Math.max(page + 1, 4));
  const numbers: (number | null)[] = Array.from({ length: end - start + 1 }, (_, index) => start + index);
  if (start > 2) numbers.unshift(null);
  if (start > 1) numbers.unshift(1);
  if (end < pages - 1) numbers.push(null);
  if (end < pages) numbers.push(pages);
  return numbers;
}

export function Pager({ page, pages, onSelect, href }: PagerProps) {
  function item(target: number, label: string, className: string | undefined, content: ReactNode) {
    const classes = cn(linkStyles.link, styles.paginationItem, className);
    if (href) {
      return <PageLink className={classes} href={href(target)} aria-label={label}>{content}</PageLink>;
    }
    return (
      <button type="button" className={classes} aria-label={label} aria-current={target === page ? "page" : undefined} onClick={() => onSelect?.(target)}>
        {content}
      </button>
    );
  }

  function arrow(target: number, label: string, kind: string, flip?: string) {
    const icon = <span className={cn(styles.iconButton, kind, flip)} />;
    const disabled = target < 1 || target > pages || target === page;
    return (
      <li>
        {disabled ? <span className={cn(styles.paginationItem, styles.disabled, kind)}>{icon}</span> : item(target, label, kind, icon)}
      </li>
    );
  }

  return (
    <nav className={styles.paginationContainer} style={ICONS} aria-label="Halaman">
      <ul className={styles.paginationList}>
        {arrow(1, "Halaman pertama", styles.firstLast, styles.first)}
        {arrow(page - 1, "Halaman sebelumnya", styles.previousNext, styles.previous)}
        {pageNumbers(page, pages).map((number, index) => (
          <li key={number ?? `gap-${index}`}>
            {number === null ? (
              <span className={cn(styles.paginationItem, styles.ellipsis)}>...</span>
            ) : (
              item(number, `Halaman ${number}`, number === page ? styles.selected : undefined, number)
            )}
          </li>
        ))}
        {arrow(page + 1, "Halaman berikutnya", styles.previousNext)}
        {arrow(pages, "Halaman terakhir", styles.firstLast)}
      </ul>
    </nav>
  );
}
