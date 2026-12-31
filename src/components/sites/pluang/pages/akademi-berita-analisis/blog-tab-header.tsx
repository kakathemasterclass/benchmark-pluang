import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { TRADE_URL } from "../../links";
import { SearchInputIcon } from "../../shared/page-icons";
import linkStyles from "../../shared/styles/link.module.css";
import blogTabHeaderStyles from "../../shared/styles/blog-tab-header.module.css";

const LINKS: { href: string; className?: string; span: string }[] = [
  { href: "/akademi", span: "Informasi Terkini Untukmu" },
  { href: "/akademi/blog", span: "Blog" },
  {
    href: "/akademi/berita-analisis",
    className: blogTabHeaderStyles.tabButtonActive,
    span: "Berita & Analisis",
  },
  { href: "/akademi/pelajari", span: "Pelajari" },
  { href: "/akademi/kamus", span: "Kamus" },
];

export function BlogTabHeader() {
  return (
    <div className={blogTabHeaderStyles.tabsContainer}>
      <div className={blogTabHeaderStyles.containerFullWidth}>
        <div className={blogTabHeaderStyles.containerGrid}>
          <div className={blogTabHeaderStyles.tabsItem}>
            <div className={blogTabHeaderStyles.tabsWrapper} aria-label="scrollable prevent tabs example">
              {LINKS.map((item, index) => (
                <PageLink key={index} className={linkStyles.link} href={item.href}>
                  <div className={cn(blogTabHeaderStyles.tabButton, item.className)}><span>{item.span}</span></div>
                </PageLink>
              ))}
            </div>
          </div>
          <div className={blogTabHeaderStyles.actionsItem}>
            <div className={blogTabHeaderStyles.bookmarkWrapper}>
              <PageLink href={TRADE_URL} target="_blank" aria-label="Artikel tersimpan">
                <PageImage className={cn("nativeImage cursor", blogTabHeaderStyles.bookmarkIcon)} file="blogBookmarks.webp" alt="" fit="none" />
              </PageLink>
            </div>
            <PageLink className={linkStyles.link} href="/akademi/cari">
              <PageImage className={cn("nativeImage cursor show-medium", blogTabHeaderStyles.searchIcon)} file="searchUnselected.webp" alt="search-icon" fit="none" />
              <div className={cn("hide-medium", blogTabHeaderStyles.searchInputWrapper)}>
                <SearchInputIcon className={blogTabHeaderStyles.searchIconInline} />
                <span className={blogTabHeaderStyles.searchPlaceholder}>Cari berita, blog, atau artikel</span>
              </div>
            </PageLink>
          </div>
        </div>
      </div>
    </div>
  );
}
