import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import breadcrumbsStyles from "../../shared/styles/breadcrumbs.module.css";

export function Breadcrumbs() {
  return (
    <div className="main-container">
      <div className={cn(breadcrumbsStyles.breadcrumbContainer, breadcrumbsStyles.topMargin)}>
        <span>
          <PageLink className={linkStyles.link} href="/">Home</PageLink>
          <span className={breadcrumbsStyles.separator}>/</span>
        </span>
        <span><span className={breadcrumbsStyles.currentPage}>Akademi</span></span>
      </div>
    </div>
  );
}
