import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import breadcrumbsBiayaStyles from "../../shared/styles/breadcrumbs-biaya.module.css";
import toolsLandingPageStyles from "./tools-landing-page.module.css";

export function ToolsLandingPage() {
  return (
    <div className={toolsLandingPageStyles.crumb}>
      <div className={cn(breadcrumbsBiayaStyles.breadcrumbContainer, breadcrumbsBiayaStyles.hidePadding)}>
        <span>
          <PageLink href="/">Beranda</PageLink>
          <span className={breadcrumbsBiayaStyles.separator}>/</span>
        </span>
        <span><span className={breadcrumbsBiayaStyles.currentPage}>Tools</span></span>
      </div>
    </div>
  );
}
