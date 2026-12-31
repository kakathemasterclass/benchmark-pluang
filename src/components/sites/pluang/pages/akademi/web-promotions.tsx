import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import webPromotionsStyles from "./web-promotions.module.css";
import titleBlogStyles from "./title-blog.module.css";
import webBlogCardStyles from "./web-blog-card.module.css";

const BLOG_CARDS = [
  {
    href: "/akademi/blog/panduan-investasi-saham-as-2027-di-pluang",
    image: "my9yzlk6nrt28dif07q_panduan-investasi-saham-as-2027.webp",
    tagText: "pluang insight",
    cardTitle: "Investasi Saham AS 2027: Panduan Lengkap 900+ Saham AS dan ETF di Pluang",
    dateTitleAlt: "30 Dec 2026, 5:06 PM",
  },
  {
    href: "/akademi/blog/crypto-delisting-28dec",
    image: "defaultImage2.webp",
    tagText: "announcement",
    cardTitle: "Pengumuman Delisting: PRIME Akan Delisting dari Pluang",
    dateTitleAlt: "28 Dec 2026, 2:41 PM",
  },
  {
    href: "/akademi/blog/trailing-stop-crypto-futures",
    image: "my15avm9gphor68oi9i_Gemini_Generated_Image_cb01455c7f95d377.webp",
    tagText: "announcement",
    cardTitle: "Trailing Stop Crypto Futures Kini Sudah Tersedia! ",
    dateTitleAlt: "24 Dec 2026, 12:53 PM",
  },
];

const BLOG_CARDS_2 = [
  {
    href: "/akademi/blog/crypto-delisting-16decA8",
    image: "mxpx4fa3i6bddd280l_BANNER-ANNOUNCEMENT-DELISTING-CRYPTO.webp",
    tagText: "announcement",
    cardTitle: "Pengumuman Delisting: A8, SD, dan ZKJ Akan Delisting dari Pluang",
    dateTitleAlt: "16 Dec 2026, 4:18 PM",
  },
  {
    href: "/akademi/blog/crypto-delisting-16dec",
    image: "mxpsa8lornvdcrya53_BANNER-ANNOUNCEMENT-DELISTING-CRYPTO.webp",
    tagText: "announcement",
    cardTitle: "Pengumuman Delisting: PNUT Delisting dari Pluang",
    dateTitleAlt: "16 Dec 2026, 2:03 PM",
  },
  {
    href: "/akademi/blog/fed-naik-bunga-emas-malah-naik-2-persen",
    image: "mxgztb1h71wmedqkpt9_fed-increases-rate-by-2-5.webp",
    tagText: "pluang insight",
    cardTitle: "Fed Naikkan Suku Bunga, Emas Malah Naik 2%",
    dateTitleAlt: "10 Dec 2026, 10:22 AM",
  },
  {
    href: "/akademi/blog/crypto-delisting-9des",
    image: "mxfuppi7jtca6iszulq_BANNER-ANNOUNCEMENT-DELISTING-CRYPTO.webp",
    tagText: "announcement",
    cardTitle: "Pengumuman Delisting: GLMR, GNS, HEI, dan MOVR Akan Delisting dari Pluang",
    dateTitleAlt: "9 Dec 2026, 3:13 PM",
  },
  {
    href: "/akademi/blog/informasi-kendala-top-up-virtual-account-bca",
    image: "mx8mzb5dy6ra2s43qop_Informasi-Kendala-Top-Up.webp",
    tagText: "announcement",
    cardTitle: "Informasi Kendala Top Up melalui Virtual Account BCA",
    dateTitleAlt: "4 Dec 2026, 1:52 PM",
  },
  {
    href: "/akademi/blog/cara-dapat-passive-income-pluang-earn",
    image: "mx7f8e0623w4xoce5dy_kv-pluang-earn.webp",
    tagText: "announcement",
    cardTitle: "Makin Mudah Dapat Passive Income Hingga 11,34% per Tahun Dengan Pluang Earn",
    dateTitleAlt: "3 Dec 2026, 5:38 PM",
  },
];

export function WebPromotions() {
  return (
    <div className="main-container">
      <div className={webPromotionsStyles.titleWrapper} id="Promo">
        <div className={titleBlogStyles.titleWrapper}>
          <div className={titleBlogStyles.container}>
            <div className={titleBlogStyles.contentWrapper}>
              <div className={titleBlogStyles.title}>Blog</div>
              <div className={titleBlogStyles.desc}>{"Temukan berbagai tips & informasi yang dapat membantumu menjadi investor yang andal"}</div>
            </div>
            <PageLink className={titleBlogStyles.seeMoreLink} href="/akademi/blog">Lihat Semua</PageLink>
          </div>
        </div>
      </div>
      <div className={webPromotionsStyles.blogsContainer}>
        {BLOG_CARDS.map((item, index) => (
          <div key={index} className={cn(webPromotionsStyles.blogCardAlt, webPromotionsStyles.blogCard)}>
            <PageLink className={linkStyles.link} href={item.href}>
              <div className={webPromotionsStyles.blogCardWrapper}>
                <div className={cn("cursor", webBlogCardStyles.container, webBlogCardStyles.containerBorder)}>
                  <div className={webBlogCardStyles.imageWrapper}>
                    <div className={webBlogCardStyles.imageContainer}>
                      <div style={{ maxWidth: 400, maxHeight: 125, overflow: "hidden" }}>
                        <PageImage className={webBlogCardStyles.image} file={item.image} width={400} height={125} alt="card-image" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    </div>
                    <div className={webBlogCardStyles.tag}><span className={webBlogCardStyles.tagText}>{item.tagText}</span></div>
                  </div>
                  <div className={webBlogCardStyles.contentWrapper}>
                    <div className={webBlogCardStyles.contentContainer}>
                      <div className={webBlogCardStyles.titleWrapper}>
                        <div className={webBlogCardStyles.cardTitle}>{item.cardTitle}</div>
                      </div>
                      <div className={webBlogCardStyles.dateWrapper}>
                        <span className={webBlogCardStyles.dateTitleAlt}>{item.dateTitleAlt}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PageLink>
          </div>
        ))}
        <div className={cn(webPromotionsStyles.blogCardAlt, webPromotionsStyles.blogCard)}>
          <PageLink className={linkStyles.link} href="/akademi/blog/cara-top-up-saldo-idr-pluang">
            <div className={webPromotionsStyles.blogCardWrapper}>
              <div className={cn("cursor", webBlogCardStyles.container, webBlogCardStyles.containerBorder)}>
                <div className={webBlogCardStyles.imageWrapper}>
                  <div className={webBlogCardStyles.imageContainer}>
                    <div style={{ maxWidth: 400, maxHeight: 125, overflow: "hidden" }}>
                      <PageImage className={webBlogCardStyles.image} file="my14azd19kbk3jwff6k_INTC-_5.webp" width={400} height={125} alt="card-image" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  </div>
                </div>
                <div className={webBlogCardStyles.contentWrapper}>
                  <div className={webBlogCardStyles.contentContainer}>
                    <div className={webBlogCardStyles.titleWrapper}>
                      <div className={webBlogCardStyles.cardTitle}>Cara Top Up Saldo IDR Pluang: Panduan Lengkap IDR Balance 2026</div>
                    </div>
                    <div className={webBlogCardStyles.dateWrapper}>
                      <span className={webBlogCardStyles.dateTitleAlt}>24 Dec 2026, 12:28 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PageLink>
        </div>
        {BLOG_CARDS_2.map((item, index) => (
          <div key={index} className={cn(webPromotionsStyles.blogCardAlt, webPromotionsStyles.blogCard)}>
            <PageLink className={linkStyles.link} href={item.href}>
              <div className={webPromotionsStyles.blogCardWrapper}>
                <div className={cn("cursor", webBlogCardStyles.container, webBlogCardStyles.containerBorder)}>
                  <div className={webBlogCardStyles.imageWrapper}>
                    <div className={webBlogCardStyles.imageContainer}>
                      <div style={{ maxWidth: 400, maxHeight: 125, overflow: "hidden" }}>
                        <PageImage className={webBlogCardStyles.image} file={item.image} width={400} height={125} alt="card-image" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    </div>
                    <div className={webBlogCardStyles.tag}><span className={webBlogCardStyles.tagText}>{item.tagText}</span></div>
                  </div>
                  <div className={webBlogCardStyles.contentWrapper}>
                    <div className={webBlogCardStyles.contentContainer}>
                      <div className={webBlogCardStyles.titleWrapper}>
                        <div className={webBlogCardStyles.cardTitle}>{item.cardTitle}</div>
                      </div>
                      <div className={webBlogCardStyles.dateWrapper}>
                        <span className={webBlogCardStyles.dateTitleAlt}>{item.dateTitleAlt}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PageLink>
          </div>
        ))}
      </div>
      <div className={webPromotionsStyles.seeMoreWrapper}>
        <PageLink className={linkStyles.link} href="/akademi/blog">Lihat Semua</PageLink>
      </div>
    </div>
  );
}
