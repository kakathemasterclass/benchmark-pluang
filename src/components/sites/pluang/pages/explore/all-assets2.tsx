import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import allAssetsStyles from "./all-assets.module.css";
import searchAssetStyles from "./search-asset.module.css";
import tabComponentStyles from "./tab-component.module.css";

const TAB_LINKS = [
  { href: "/explore", className: allAssetsStyles.activeTab, tabLabelDesktop: "Discover", tabLabelMobile: "Discover" },
  { href: "/explore/crypto", className: allAssetsStyles.tab, tabLabelDesktop: "Crypto", tabLabelMobile: "Crypto" },
  { href: "/explore/us-market", className: allAssetsStyles.tab, tabLabelDesktop: "Pasar AS", tabLabelMobile: "US" },
  { href: "/explore/indo-market", className: allAssetsStyles.tab, tabLabelDesktop: "Pasar ID", tabLabelMobile: "ID" },
  {
    href: "/explore/metals-plus",
    className: allAssetsStyles.tab,
    tabLabelDesktop: "Metals+",
    tabLabelMobile: "Metals+",
  },
];

export function AllAssets2() {
  return (
    <div className={allAssetsStyles.headerContainer}>
      <div className={allAssetsStyles.searchContainer}>
        <PageLink className={searchAssetStyles.searchContainer} href="/explore/search">
          <PageImage file="search.webp" width={20} height={20} alt="search" />
          <div className={cn("show-medium", searchAssetStyles.searchText)}>Cari saham, crypto, atau reksa dana</div>
          <div className={cn("hide-medium", searchAssetStyles.searchText)}>{" Cari saham, crypto, atau reksa dana"}</div>
        </PageLink>
      </div>
      <div className={allAssetsStyles.tabContainer}>
        <div className={allAssetsStyles.tabContainerLeft}>
          <div className={allAssetsStyles.tabAllAssetsHead}>
            <div className={tabComponentStyles.tabsRoot}>
              <div className={tabComponentStyles.tabsScroller}>
                {TAB_LINKS.map((item, index) => (
                  <PageLink key={index} className={tabComponentStyles.tabLink} href={item.href} target="_self">
                    <span>
                      <span className={cn(tabComponentStyles.tabInner, item.className)}>
                        <span className={tabComponentStyles.tabLabelWrapper}>
                          <span className={tabComponentStyles.tabLabelDesktop}>{item.tabLabelDesktop}</span>
                          <span className={tabComponentStyles.tabLabelMobile}>{item.tabLabelMobile}</span>
                        </span>
                      </span>
                    </span>
                  </PageLink>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={allAssetsStyles.tabContainerRight}>
          <div className={allAssetsStyles.search}>
            <PageLink className={searchAssetStyles.searchContainer} href="/explore/search">
              <PageImage file="search.webp" width={20} height={20} alt="search" />
              <div className={cn("show-medium", searchAssetStyles.searchText)}>Cari saham, crypto, atau reksa dana</div>
              <div className={cn("hide-medium", searchAssetStyles.searchText)}>{" Cari saham, crypto, atau reksa dana"}</div>
            </PageLink>
          </div>
        </div>
      </div>
    </div>
  );
}
