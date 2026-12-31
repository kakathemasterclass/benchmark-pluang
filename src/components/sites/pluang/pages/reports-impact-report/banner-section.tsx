import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import bannerSectionStyles from "./banner-section.module.css";

export function BannerSection() {
  return (
    <div className={bannerSectionStyles.banner}>
      <div className={cn("body-container", bannerSectionStyles.bannerContainer)}>
        <div className={bannerSectionStyles.title}>Impact Report</div>
        <div className={bannerSectionStyles.heading}>{"Satu Pluang, "}<br />{" Jutaan Jejak"}</div>
        <div className={bannerSectionStyles.description}>
          {"Di tengah gejolak global, daya beli menurun dan kelas menengah menyusut: dari 57 juta jiwa (2019) "}
          <br />
          {"menjadi 48 juta jiwa (2024).* "}
          <br />
          {" Pertanyaannya: Apakah kita akan terus terpuruk, atau berani menciptakan peluang baru?"}
        </div>
        <div className={bannerSectionStyles.note}>*Badan Pusat Statistik Data (2024)</div>
        <div className={bannerSectionStyles.btnView}>
          <PageLink href="https://image-cdn.pluang.com/web/docs/PLUANG+IMPACT+REPORT+2025.pdf" download="" target="_blank">
            <button className={cn(customButtonStyles.button, bannerSectionStyles.viewBtn)} type="button">Download Laporan</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
