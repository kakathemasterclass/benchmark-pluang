import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import titleBlogStyles from "./title-blog.module.css";
import webAcademySectionStyles from "./web-academy-section.module.css";
import academyWebCardStyles from "./academy-web-card.module.css";

const COURSE_ITEMS = [
  {
    href: "/blog/academy/diversifikasi-aset-101",
    image: "lf7krvmnd4qyas5i53o-Diversifikasi-101-Article.webp",
    newsTitle: "Diversifikasi 101",
    articleCount: "4 Artikel",
  },
  {
    href: "/blog/academy/leverage-101",
    image: "laajpvj8pkv0qn8m9n-LEVERAGE_APA-ITU-LEVERAGE-01.webp",
    newsTitle: "Leverage 101",
    articleCount: "8 Artikel",
  },
  { href: "/blog/academy/NFT-101", image: "l2j0n8qdjh96arx19y-1-Apa-Itu-NFT-100.webp", newsTitle: "NFT 101", articleCount: "9 Artikel" },
  { href: "/blog/academy/IPO-101", image: "l14d14211na7cdzuzsd-1-Apa-itu-IPO-80.webp", newsTitle: "IPO 101", articleCount: "5 Artikel" },
];

export function WebAcademySection() {
  return (
    <div className={webAcademySectionStyles.containerMaxWidth}>
      <div className={webAcademySectionStyles.academyCardSlide}>
        <div className={webAcademySectionStyles.titleWrapper}>
          <div className={cn(titleBlogStyles.titleWrapper, titleBlogStyles.borderSuccess)}>
            <div className={titleBlogStyles.container}>
              <div className={titleBlogStyles.contentWrapper}>
                <div className={titleBlogStyles.title}>Pelajari</div>
                <div className={titleBlogStyles.desc}>Jadi investor yang lebih cerdas dengan belajar dasar-dasar investasi</div>
              </div>
              <PageLink className={titleBlogStyles.seeMoreLink} href="/akademi/pelajari">Lihat Semua</PageLink>
            </div>
          </div>
        </div>
        <div className={webAcademySectionStyles.scrollContainer}>
          <div className={webAcademySectionStyles.coursesContainer}>
            {COURSE_ITEMS.map((item, index) => (
              <div key={index} className={webAcademySectionStyles.courseItem}>
                <PageLink className={webAcademySectionStyles.courseLink} href={item.href}>
                  <div className={webAcademySectionStyles.courseCardWrapper}>
                    <div className={cn("cursor", academyWebCardStyles.imgBox)}>
                      <div className={academyWebCardStyles.imageWrapper}>
                        <div style={{ maxWidth: 380, maxHeight: 220, overflow: "hidden" }}>
                          <PageImage file={item.image} width={380} height={220} alt="cards" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        <div className={academyWebCardStyles.topContainer}>
                          <div className={academyWebCardStyles.levelItem}>
                            <div className={academyWebCardStyles.levelWrapper}>
                              <div className={cn(academyWebCardStyles.classTag, academyWebCardStyles.beginnerLevel)}><span className={academyWebCardStyles.levelText}>Pemula</span></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={academyWebCardStyles.contentWrapper}>
                        <span className={academyWebCardStyles.newsTitle}>{item.newsTitle}</span>
                        <span className={academyWebCardStyles.articleCount}>{item.articleCount}</span>
                      </div>
                    </div>
                  </div>
                </PageLink>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
