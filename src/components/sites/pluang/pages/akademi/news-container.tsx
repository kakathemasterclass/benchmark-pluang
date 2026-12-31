import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { ClickThrough } from "../../shared/click-through";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import titleBlogStyles from "./title-blog.module.css";
import newsContainerStyles from "./news-container.module.css";
import webSplitCardStyles from "./web-split-card.module.css";

const NEWS_ITEMS = [
  {
    newsDateAlt: "11 hours ago",
    href: "/akademi/berita-analisis/private-placement-saham-adalah",
    newsTitle: "Private Placement Saham Adalah: Aturan OJK & Efek Dilusi",
    image: "myb0kr924fx44zi108v_private-placement-saham-adalah.webp",
  },
  {
    newsDateAlt: "11 hours ago",
    href: "/akademi/berita-analisis/waran-saham-adalah-cara-kerja",
    newsTitle: "Waran Saham Adalah: Cara Kerja, Harga Tebus & Risikonya",
    image: "myb0eakp15xspn6mlc3_waran-saham-adalah-cara-kerja.webp",
  },
  {
    newsDateAlt: "11 hours ago",
    href: "/akademi/berita-analisis/rups-dan-rupslb-adalah",
    newsTitle: "RUPS dan RUPSLB Adalah: Hak Pemegang Saham & eASY.KSEI",
    image: "myb0aq0r4piith3x8k_rups-dan-rupslb-adalah.webp",
  },
  {
    newsDateAlt: "30 Dec 2026, 10:16 AM",
    href: "/akademi/berita-analisis/apa-itu-stock-split-saham",
    newsTitle: "Stock Split Adalah: Pengertian, Dampak Harga & Jumlah Lot",
    image: "my9kc30igu5q1l7e23_apa-itu-stock-split-saham.webp",
  },
  {
    newsDateAlt: "30 Dec 2026, 10:12 AM",
    href: "/akademi/berita-analisis/saham-dcii-profil-dci-indonesia",
    newsTitle: "Saham DCII Milik Siapa? Profil, Dividen & Harga 1 Lot",
    image: "my9k55u8sf065laaebm_saham-dcii-profil-dci-indonesia.webp",
  },
];

export function NewsContainer() {
  return (
    <div className={newsContainerStyles.containerMaxWidth}>
      <div className={newsContainerStyles.mainItem}>
        <div className={cn(titleBlogStyles.titleWrapper, titleBlogStyles.borderBluelight)}>
          <div className={titleBlogStyles.container}>
            <div className={titleBlogStyles.contentWrapper}>
              <div className={titleBlogStyles.title}>{"Berita & Analisis"}</div>
              <div className={titleBlogStyles.desc}>Baca informasi terkini seputar keuangan dan investasi dari Redaksi Pluang</div>
            </div>
            <PageLink className={titleBlogStyles.seeMoreLink} href="/akademi/berita-analisis">Lihat Semua</PageLink>
          </div>
        </div>
        <div className={newsContainerStyles.container}>
          <div className={newsContainerStyles.firstNewsItem}>
            <PageLink className={cn(linkStyles.link, newsContainerStyles.firstNewsLink)} href="/akademi/berita-analisis/fraksi-harga-saham-bei-tick-size">
              <div className={newsContainerStyles.leftNewsWrapper}>
                <div className={newsContainerStyles.leftNewsImageContainer}>
                  <PageImage file="myb0q7n9ws6z7xet21r_fraksi-harga-saham-bei-tick-size.webp" width={530} height={275} alt="Picture of the author" fit="none" />
                </div>
                <div className={newsContainerStyles.leftNewsContent}>
                  <div className={newsContainerStyles.leftNewsHeader}>
                    <div className={newsContainerStyles.tagItem}><span className={newsContainerStyles.tagText}>pluang insight</span></div>
                    <span className={newsContainerStyles.leftNewsDate}>11 hours ago</span>
                  </div>
                  <span className={newsContainerStyles.leftNewsTitle}>{"Fraksi Harga Saham BEI: Tabel Tick Size & Cara Hitungnya"}</span>
                  <div className={newsContainerStyles.leftNewsTickerBox} />
                </div>
              </div>
            </PageLink>
          </div>
          <div className={newsContainerStyles.rightColumnItem}>
            <div className={newsContainerStyles.rightColumnInner}>
              <ClickThrough area={`.${webSplitCardStyles.newsCardBox}`} link="a[data-card-link]">
                {NEWS_ITEMS.map((item, index) => (
                  <div key={index} className={newsContainerStyles.newsItem}>
                    <div className={cn("cursor", webSplitCardStyles.newsCardBox)}>
                      <div className={webSplitCardStyles.contentItem}>
                        <div className={webSplitCardStyles.tagDateContainer}>
                          <PageLink className={linkStyles.link} href="/akademi/tags/pluang insight">
                            <div className={webSplitCardStyles.tagItem}><span className={webSplitCardStyles.tagText}>pluang insight</span></div>
                          </PageLink>
                          <span className={webSplitCardStyles.newsDateAlt}>{item.newsDateAlt}</span>
                        </div>
                        <PageLink className={linkStyles.link} href={item.href} data-card-link><span className={webSplitCardStyles.newsTitle}>{item.newsTitle}</span></PageLink>
                      </div>
                      <div className={webSplitCardStyles.imageItem}>
                        <PageImage className={webSplitCardStyles.cardImage} file={item.image} width={112} height={58} alt="card-image" fit="none" />
                      </div>
                    </div>
                  </div>
                ))}
              </ClickThrough>
            </div>
          </div>
        </div>
        <div className={newsContainerStyles.seeMoreMobile}>
          <PageLink className={newsContainerStyles.seeMoreLink} href="/akademi/berita-analisis">Lihat Semua</PageLink>
        </div>
      </div>
    </div>
  );
}
