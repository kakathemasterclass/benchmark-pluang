import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { Pager } from "../../shared/pager";
import blogBarCodeBannerStyles from "../../shared/styles/blog-bar-code-banner.module.css";
import linkStyles from "../../shared/styles/link.module.css";
import breadcrumbsStyles from "../../shared/styles/breadcrumbs.module.css";
import webBlogsStyles from "./web-blogs.module.css";
import newsWebCardStyles from "../../shared/styles/news-web-card.module.css";
import recommendedArticlesStyles from "../../shared/styles/recommended-articles.module.css";
import rightSliderCardStyles from "../../shared/styles/right-slider-card.module.css";
import recommendedTagStyles from "../../shared/styles/recommended-tag.module.css";

const LINKS = [
  {
    span: <><PageLink className={linkStyles.link} href="/">Home</PageLink><span className={breadcrumbsStyles.separator}>/</span></>,
  },
  {
    span: <><PageLink className={linkStyles.link} href="/akademi">Akademi</PageLink><span className={breadcrumbsStyles.separator}>/</span></>,
  },
  { span: <span className={breadcrumbsStyles.currentPage}>Blog</span> },
];

const LINKS_2 = [
  {
    href: "/akademi/blog/panduan-investasi-saham-as-2027-di-pluang",
    tagText: "pluang insight",
    dateText: "30 Dec 2026, 5:06 PM",
    titleText: "Investasi Saham AS 2027: Panduan Lengkap 900+ Saham AS dan ETF di Pluang",
    textDescription: "Investasi saham AS di 2027 bisa dimulai dari satu aplikasi: pilih saham atau ETF, pelajari risikonya, lalu transaksikan sesuai nominal yang kamu...",
    image: "my9yzlk6nrt28dif07q_panduan-investasi-saham-as-2027.webp",
  },
  {
    href: "/akademi/blog/crypto-delisting-28dec",
    tagText: "announcement",
    dateText: "28 Dec 2026, 2:41 PM",
    titleText: "Pengumuman Delisting: PRIME Akan Delisting dari Pluang",
    textDescription: "Pluang akan delisting 1 koin ini pada 30 Desember 2026. Segera jual asetmu sebelum tanggal delisting yang dilakukan.",
    image: "defaultImage2.webp",
  },
  {
    href: "/akademi/blog/trailing-stop-crypto-futures",
    tagText: "announcement",
    dateText: "24 Dec 2026, 12:53 PM",
    titleText: "Trailing Stop Crypto Futures Kini Sudah Tersedia! ",
    textDescription: "Capek menggeser Stop Loss setiap harga bergerak? Pahami cara kerja Trailing Stop sebelum mencobanya di Crypto Futures Pluang. Baca selengkapnya.",
    image: "my15avm9gphor68oi9i_Gemini_Generated_Image_cb01455c7f95d377.webp",
  },
];

const LINKS_3 = [
  {
    href: "/akademi/blog/crypto-delisting-16decA8",
    tagText: "announcement",
    dateText: "16 Dec 2026, 4:18 PM",
    titleText: "Pengumuman Delisting: A8, SD, dan ZKJ Akan Delisting dari Pluang",
    textDescription: "Pluang akan delisting 3 koin ini pada 22 Desember 2026. Segera jual asetmu sebelum tanggal delisting yang dilakukan. Cek daftar koin dan info...",
    image: "mxpx4fa3i6bddd280l_BANNER-ANNOUNCEMENT-DELISTING-CRYPTO.webp",
  },
  {
    href: "/akademi/blog/crypto-delisting-16dec",
    tagText: "announcement",
    dateText: "16 Dec 2026, 2:03 PM",
    titleText: "Pengumuman Delisting: PNUT Delisting dari Pluang",
    textDescription: "Pluang akan delisting 1 koin ini pada 16 Desember 2026. Segera jual asetmu sebelum tanggal delisting yang dilakukan. Cek daftar koin dan info...",
    image: "mxpsa8lornvdcrya53_BANNER-ANNOUNCEMENT-DELISTING-CRYPTO.webp",
  },
  {
    href: "/akademi/blog/fed-naik-bunga-emas-malah-naik-2-persen",
    tagText: "pluang insight",
    dateText: "10 Dec 2026, 10:22 AM",
    titleText: "Fed Naikkan Suku Bunga, Emas Malah Naik 2%",
    textDescription: "Bunga naik biasanya jadi kabar buruk buat emas. Tapi pada 9 Desember 2026, The Fed menaikkan bunga dan harga emas malah melonjak 2,1% dalam satu hari....",
    image: "mxgztb1h71wmedqkpt9_fed-increases-rate-by-2-5.webp",
  },
  {
    href: "/akademi/blog/crypto-delisting-9des",
    tagText: "announcement",
    dateText: "9 Dec 2026, 3:13 PM",
    titleText: "Pengumuman Delisting: GLMR, GNS, HEI, dan MOVR Akan Delisting dari Pluang",
    textDescription: "Pluang akan delisting 4 koin ini pada 21 Desember 2026. Segera jual asetmu sebelum tanggal delisting yang dilakukan. Cek daftar koin dan info...",
    image: "mxfuppi7jtca6iszulq_BANNER-ANNOUNCEMENT-DELISTING-CRYPTO.webp",
  },
  {
    href: "/akademi/blog/informasi-kendala-top-up-virtual-account-bca",
    tagText: "announcement",
    dateText: "4 Dec 2026, 1:52 PM",
    titleText: "Informasi Kendala Top Up melalui Virtual Account BCA",
    textDescription: "Sejak 1 Desember 2026, sebagian top up melalui Virtual Account (VA) BCA mengalami keterlambatan masuk ke saldo Pluang karena kendala dari sisi bank....",
    image: "mx8mzb5dy6ra2s43qop_Informasi-Kendala-Top-Up.webp",
  },
  {
    href: "/akademi/blog/cara-dapat-passive-income-pluang-earn",
    tagText: "announcement",
    dateText: "3 Dec 2026, 5:38 PM",
    titleText: "Makin Mudah Dapat Passive Income Hingga 11,34% per Tahun Dengan Pluang Earn",
    textDescription: "Investasi selalu soal momentum dan timing. Saat pasar sedang bergejolak, wajar jika Sobat Cuan memilih menunggu momen yang tepat. Akibatnya, uang...",
    image: "mx7f8e0623w4xoce5dy_kv-pluang-earn.webp",
  },
];

const LINKS_4 = [
  {
    href: "/akademi/blog/screeners-19dec",
    image: "668e3d9d6a58bd054f710f7d-mjawj1v1enozr27fgif-SCREENERS_Blog.webp",
    tagText: "announcement",
    title: "Temukan Aset yang Tepat dengan Lebih Cepat Pakai Screeners!",
  },
  {
    href: "/akademi/blog/selat-hormuz-jalur-paling-berbahaya-di-dunia",
    image: "mmlkv2o8shtnekhhsys_selat-hormuz.webp",
    tagText: "pluang insight",
    title: "Selat Hormuz: Jalur Paling Berbahaya di Dunia",
  },
  {
    href: "/akademi/blog/minyak-vs-emas-mana-lebih-baik-saat-krisis",
    image: "mmlmzai39dkwjw7uhcn_Beda-emas-offshore-dan-onshore.webp",
    tagText: "pluang insight",
    title: "Minyak vs Emas: Mana yang Lebih Baik sebagai Lindung Nilai...",
  },
];

const RIGHT_BLOGS = [
  {
    href: "/blog/resource/pengumuman-migrasi-gala",
    rightTitleText: "Pengumuman Migrasi GALA menjadi GALA V2",
    image: "lhkof8u84zyn6wgi15m-Untitled-design---2023-05-12T215123-796.jpg",
  },
  {
    href: "/blog/resource/pengumuman-transfer-usdt-pluang",
    rightTitleText: "Nikmati Transfer USDT Via TRX Network di Aplikasi Pluang!",
    image: "lgg3nv0sw1s7jr8joeo-Untitled-design---2023-04-14T121150-931.jpg",
  },
  {
    href: "/blog/resource/fitur-analisis-teknikal-april",
    rightTitleText: "Cek Tren Harga Aset Anti Ribet dengan Dua Fitur Baru Pluang!",
    image: "lgg3e46zvadeu9ni8d-Untitled-design---2023-04-14T121150-931.jpg",
  },
];

export function WebBlogs() {
  return (
    <div className="main-container">
      <div className={webBlogsStyles.blogContainer}>
        <div className={webBlogsStyles.leftContainer}>
          <div className={cn(breadcrumbsStyles.breadcrumbContainer, breadcrumbsStyles.topMargin)}>
            {LINKS.map((item, index) => (
              <span key={index}>{item.span}</span>
            ))}
          </div>
          <div className={webBlogsStyles.blogsSection}>
            {LINKS_2.map((item, index) => (
              <div key={index}>
                <PageLink className={linkStyles.link} href={item.href}>
                  <div className={newsWebCardStyles.cardContainer}>
                    <div className={newsWebCardStyles.blogContainer}>
                      <div className={newsWebCardStyles.blogContent}>
                        <div className={newsWebCardStyles.tickerDate}>
                          <div className={newsWebCardStyles.tagText}>{item.tagText}</div>
                          <div className={newsWebCardStyles.dateText}>{item.dateText}</div>
                        </div>
                        <div className={newsWebCardStyles.titleText}>{item.titleText}</div>
                        <div className={newsWebCardStyles.textDescription}>{item.textDescription}</div>
                      </div>
                      <div className={newsWebCardStyles.image}>
                        <PageImage file={item.image} width={234} height={122} alt="news card image" fit="none" />
                      </div>
                    </div>
                  </div>
                </PageLink>
              </div>
            ))}
            <div>
              <PageLink className={linkStyles.link} href="/akademi/blog/cara-top-up-saldo-idr-pluang">
                <div className={newsWebCardStyles.cardContainer}>
                  <div className={newsWebCardStyles.blogContainer}>
                    <div className={newsWebCardStyles.blogContent}>
                      <div className={newsWebCardStyles.tickerDate}>
                        <div className={newsWebCardStyles.dateText}>24 Dec 2026, 12:28 PM</div>
                      </div>
                      <div className={newsWebCardStyles.titleText}>Cara Top Up Saldo IDR Pluang: Panduan Lengkap IDR Balance 2026</div>
                      <div className={newsWebCardStyles.textDescription}>Kenali IDR Balance, IDR Trading, dan IDR Savings di Pluang, plus cara top up terbaru yang lebih praktis. Cek panduan lengkapnya di sini.</div>
                    </div>
                    <div className={newsWebCardStyles.image}>
                      <PageImage file="my14azd19kbk3jwff6k_INTC-_5.webp" width={234} height={122} alt="news card image" fit="none" />
                    </div>
                  </div>
                </div>
              </PageLink>
            </div>
            {LINKS_3.map((item, index) => (
              <div key={index}>
                <PageLink className={linkStyles.link} href={item.href}>
                  <div className={newsWebCardStyles.cardContainer}>
                    <div className={newsWebCardStyles.blogContainer}>
                      <div className={newsWebCardStyles.blogContent}>
                        <div className={newsWebCardStyles.tickerDate}>
                          <div className={newsWebCardStyles.tagText}>{item.tagText}</div>
                          <div className={newsWebCardStyles.dateText}>{item.dateText}</div>
                        </div>
                        <div className={newsWebCardStyles.titleText}>{item.titleText}</div>
                        <div className={newsWebCardStyles.textDescription}>{item.textDescription}</div>
                      </div>
                      <div className={newsWebCardStyles.image}>
                        <PageImage file={item.image} width={234} height={122} alt="news card image" fit="none" />
                      </div>
                    </div>
                  </div>
                </PageLink>
              </div>
            ))}
          </div>
          <div className={webBlogsStyles.paginationContainer}>
            <Pager page={1} pages={93} href={(page) => `/akademi/blog?page=${page}`} />
          </div>
        </div>
        <div className={webBlogsStyles.rightContainer}>
          <div className={webBlogsStyles.recommendedArticlesSection}>
            <div className={webBlogsStyles.recommendedTitle}>Rekomendasi Artikel</div>
            <div className={recommendedArticlesStyles.container} style={{ "--right-icon-url": "url(\"/sites/pluang/pages/chevronRight.webp\")" } as CSSProperties}>
              <Carousel options={{ perMove: 1, arrows: true, autoplay: false, type: "loop", gap: "1rem", speed: 400, pauseOnFocus: true, perPage: 1, interval: 450, pagination: true }}>
                {LINKS_4.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={linkStyles.link} href={item.href}>
                      <div className={cn("cursor", rightSliderCardStyles.container, recommendedArticlesStyles.card)} style={{ "--pl": "0", "--pr": "0" } as CSSProperties}>
                        <div className={rightSliderCardStyles.wrapper}>
                          <div className={rightSliderCardStyles.imageWrapper}>
                            <PageImage className={cn("nativeImage show-small", rightSliderCardStyles.cardImage)} file={item.image} width={"95%"} height={165} alt="cards" fit="none" />
                            <div style={{ maxWidth: 310, maxHeight: 165, overflow: "hidden" }}>
                              <PageImage className={cn("hide-small", rightSliderCardStyles.cardImage)} file={item.image} width={310} height={165} alt="cards" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </div>
                            <span className={rightSliderCardStyles.rightTagPosition}><span className={rightSliderCardStyles.tagText}>{item.tagText}</span></span>
                          </div>
                          <div className={rightSliderCardStyles.titleWrapper}><span className={rightSliderCardStyles.title}>{item.title}</span></div>
                        </div>
                      </div>
                    </PageLink>
                  </CarouselSlide>
                ))}
              </Carousel>
            </div>
          </div>
          <div className={webBlogsStyles.recommendedTagsSection}>
            <div className={webBlogsStyles.recommendedTitle}>Rekomendasi Topik</div>
            <PageLink className={cn(linkStyles.link, recommendedTagStyles.tagLink)} href="/akademi/tags/saham AS weekly">saham AS weekly</PageLink>
            <PageLink className={cn(linkStyles.link, recommendedTagStyles.tagLink)} href="/akademi/tags/crypto">crypto</PageLink>
          </div>
          <div className={webBlogsStyles.popularArticlesSection}>
            <div className={webBlogsStyles.recommendedTitle}>Artikel Populer</div>
            {RIGHT_BLOGS.map((item, index) => (
              <div key={index} className={webBlogsStyles.rightBlogs}>
                <PageLink className={linkStyles.link} href={item.href}>
                  <div className={newsWebCardStyles.cardContainer}>
                    <div className={newsWebCardStyles.blogContainer}>
                      <div className={cn(newsWebCardStyles.blogContent, webBlogsStyles.rightBlogContainer)}>
                        <div className={newsWebCardStyles.tickerDate} />
                        <div className={cn(newsWebCardStyles.titleText, webBlogsStyles.rightTitleText)}>{item.rightTitleText}</div>
                      </div>
                      <div className={cn(newsWebCardStyles.image, webBlogsStyles.imageContainer)}>
                        <PageImage file={item.image} width={234} height={122} alt="news card image" fit="none" />
                      </div>
                    </div>
                  </div>
                </PageLink>
              </div>
            ))}
          </div>
          <div className={blogBarCodeBannerStyles.container} style={{ top: 155, "--top-position-sm": "138px", "--padding-left-right": "0" } as CSSProperties}>
            <PageLink className={cn("show-small", linkStyles.link)} href="https://go.onelink.me/jTjO/PluangxWeb">
              <div className={blogBarCodeBannerStyles.mobileImageContainer}>
                <PageImage className="nativeImage" file="blogPromoBanner.webp" width={"100%"} height={"auto"} alt="chatRoomImage" fit="none" />
              </div>
            </PageLink>
            <div className="hide-small">
              <div style={{ maxWidth: 311, maxHeight: 268, overflow: "hidden" }}>
                <PageImage file="rightBarCodeBannerMin.webp" width={311} height={268} alt="Right baner" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
