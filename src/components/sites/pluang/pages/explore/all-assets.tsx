import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import allAssetsStyles from "./all-assets.module.css";
import breadcrumbsBiayaStyles from "../../shared/styles/breadcrumbs-biaya.module.css";
import assetsHeadingStyles from "./assets-heading.module.css";

export function AllAssets() {
  return (
    <div className={allAssetsStyles.container}>
      <div className={cn(breadcrumbsBiayaStyles.breadcrumbContainer, breadcrumbsBiayaStyles.exploreBreadcrumb)}>
        <span>
          <PageLink href="/">Home</PageLink>
          <span className={breadcrumbsBiayaStyles.separator}>/</span>
        </span>
        <span><span className={breadcrumbsBiayaStyles.currentPage}>Explore</span></span>
      </div>
      <div className={allAssetsStyles.titleContainer}>
        <div className={assetsHeadingStyles.assetsHeadingContainer}>
          <h1 className={assetsHeadingStyles.pageTitle}>Daftar Aset Investasi Harga dan Tren Pasar Saham AS, Saham Indonesia, Kripto, Emas dan Perak Hari Ini</h1>
        </div>
        <p className={assetsHeadingStyles.pageDescription}>{"Pantau harga real-time, top mover, dan tren pasar untuk kripto, saham AS & Indonesia, emas, dan reksa dana. Lihat pergerakan dan ambil keputusan investasi yang tepat."}</p>
      </div>
    </div>
  );
}
