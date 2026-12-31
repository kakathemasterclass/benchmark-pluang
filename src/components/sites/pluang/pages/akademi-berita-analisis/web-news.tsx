import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { Pager } from "../../shared/pager";
import blogBarCodeBannerStyles from "../../shared/styles/blog-bar-code-banner.module.css";
import linkStyles from "../../shared/styles/link.module.css";
import breadcrumbsStyles from "../../shared/styles/breadcrumbs.module.css";
import webNewsStyles from "./web-news.module.css";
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
  { span: <span className={breadcrumbsStyles.currentPage}>{"Berita & Analisis"}</span> },
];

const LINKS_2 = [
  {
    href: "/akademi/berita-analisis/fraksi-harga-saham-bei-tick-size",
    dateText: "11 hours ago",
    titleText: "Fraksi Harga Saham BEI: Tabel Tick Size & Cara Hitungnya",
    textDescription: "Diperbarui 31 Desember 2026Fraksi harga saham (tick size) adalah satuan perubahan harga minimum saat memasang order beli (bid) atau jual (offer) di...",
    image: "myb0q7n9ws6z7xet21r_fraksi-harga-saham-bei-tick-size.webp",
  },
  {
    href: "/akademi/berita-analisis/private-placement-saham-adalah",
    dateText: "11 hours ago",
    titleText: "Private Placement Saham Adalah: Aturan OJK & Efek Dilusi",
    textDescription: "Diperbarui 31 Desember 2026Private placement adalah penerbitan saham baru oleh emiten kepada pihak tertentu tanpa memberi pemegang saham lama hak...",
    image: "myb0kr924fx44zi108v_private-placement-saham-adalah.webp",
  },
  {
    href: "/akademi/berita-analisis/waran-saham-adalah-cara-kerja",
    dateText: "11 hours ago",
    titleText: "Waran Saham Adalah: Cara Kerja, Harga Tebus & Risikonya",
    textDescription: "Diperbarui 31 Desember 2026Waran saham adalah efek yang memberi hak, bukan kewajiban, untuk membeli saham baru emiten pada harga tebus tertentu dalam...",
    image: "myb0eakp15xspn6mlc3_waran-saham-adalah-cara-kerja.webp",
  },
  {
    href: "/akademi/berita-analisis/rups-dan-rupslb-adalah",
    dateText: "11 hours ago",
    titleText: "RUPS dan RUPSLB Adalah: Hak Pemegang Saham & eASY.KSEI",
    textDescription: "Diperbarui 31 Desember 2026RUPS (Rapat Umum Pemegang Saham) adalah organ perseroan terbatas yang memegang wewenang yang tidak diberikan kepada Direksi...",
    image: "myb0aq0r4piith3x8k_rups-dan-rupslb-adalah.webp",
  },
  {
    href: "/akademi/berita-analisis/apa-itu-stock-split-saham",
    dateText: "30 Dec 2026, 10:16 AM",
    titleText: "Stock Split Adalah: Pengertian, Dampak Harga & Jumlah Lot",
    textDescription: "Diperbarui 30 Desember 2026Stock split (pemecahan saham) adalah aksi korporasi memecah satu lembar saham menjadi beberapa lembar dengan nilai nominal...",
    image: "my9kc30igu5q1l7e23_apa-itu-stock-split-saham.webp",
  },
  {
    href: "/akademi/berita-analisis/saham-dcii-profil-dci-indonesia",
    dateText: "30 Dec 2026, 10:12 AM",
    titleText: "Saham DCII Milik Siapa? Profil, Dividen & Harga 1 Lot",
    textDescription: "Diperbarui 30 Desember 2026Saham DCII adalah kode emiten PT DCI Indonesia Tbk di Bursa Efek Indonesia (BEI), operator pusat data (data center) yang...",
    image: "my9k55u8sf065laaebm_saham-dcii-profil-dci-indonesia.webp",
  },
  {
    href: "/akademi/berita-analisis/saham-byan-profil-bayan-resources",
    dateText: "30 Dec 2026, 10:08 AM",
    titleText: "Saham BYAN Milik Siapa? Profil, Dividen & Harga 1 Lot",
    textDescription: "Diperbarui 30 Desember 2026Saham BYAN adalah kode emiten PT Bayan Resources Tbk di Bursa Efek Indonesia (BEI), produsen batu bara di Kalimantan yang...",
    image: "my9k07e6nx7gx09za8_saham-byan-profil-bayan-resources.webp",
  },
  {
    href: "/akademi/berita-analisis/saham-myor-profil-mayora-indah",
    dateText: "30 Dec 2026, 10:05 AM",
    titleText: "Saham MYOR Milik Siapa? Profil, Dividen & Harga 1 Lot",
    textDescription: "Diperbarui 30 Desember 2026Saham MYOR adalah kode emiten PT Mayora Indah Tbk di Bursa Efek Indonesia (BEI), produsen makanan dan minuman olahan yang...",
    image: "my9jw34eja36isn4yd8_saham-myor-profil-mayora-indah.webp",
  },
  {
    href: "/akademi/berita-analisis/saham-arto-profil-bank-jago",
    dateText: "30 Dec 2026, 9:56 AM",
    titleText: "Saham ARTO Milik Siapa? Profil, Dividen & Harga 1 Lot",
    textDescription: "Diperbarui 30 Desember 2026Saham ARTO adalah kode emiten PT Bank Jago Tbk di Bursa Efek Indonesia (BEI), bank berbasis teknologi yang dikendalikan PT...",
    image: "my9jjcbdyzhhxw5k4nj_saham-arto-profil-bank-jago.webp",
  },
  {
    href: "/akademi/berita-analisis/saham-mapi-profil-mitra-adiperkasa",
    dateText: "30 Dec 2026, 9:50 AM",
    titleText: "Saham MAPI Milik Siapa? Profil, Dividen & Harga 1 Lot",
    textDescription: "Diperbarui 30 Desember 2026Saham MAPI adalah kode emiten PT Mitra Adiperkasa Tbk di Bursa Efek Indonesia (BEI), peritel gaya hidup yang kini...",
    image: "my9jcdnr3ml7jx2trs4_saham-mapi-profil-mitra-adiperkasa.webp",
  },
  {
    href: "/akademi/berita-analisis/saham-bsde-profil-bumi-serpong-damai",
    dateText: "30 Dec 2026, 9:45 AM",
    titleText: "Saham BSDE Milik Siapa? Profil, Dividen & Harga 1 Lot",
    textDescription: "Diperbarui 30 Desember 2026Saham BSDE adalah kode emiten PT Bumi Serpong Damai Tbk di Bursa Efek Indonesia (BEI), pengembang BSD City dengan PT Paraga...",
    image: "my9j42xycxuz4co7gfg_saham-bsde-profil-bumi-serpong-damai.webp",
  },
];

const LINKS_3 = [
  {
    href: "/akademi/berita-analisis/sekuritas-terbaik-di-indonesia",
    image: "ms8nj4gtwa6b0gbh8ll_Sekuritas-terbaik.webp",
    title: "5 Sekuritas Terbaik di Indonesia 2026: Izin OJK, MKBD, dan...",
  },
  {
    href: "/akademi/berita-analisis/trading-demo-cara-latihan-trading",
    image: "mr39bkfhxdm9wzvz3hd_blobid5.webp",
    title: "Trading Demo: Cara Latihan Trading Tanpa Risiko Panduan...",
  },
  {
    href: "/akademi/berita-analisis/aplikasi-investasi-modal-10-ribu",
    image: "mq6h35o1yoymh4m7zo_tampilan-aplikasi-investasi-modal-10-ribu.webp",
    title: "5 Aplikasi Investasi Modal 10 Ribu Terbaik 2026",
  },
  {
    href: "/akademi/berita-analisis/dividen-bbri",
    image: "mqtclgj4g9idqrq4gcb_pohon-kota-dividen-bbri.webp",
    title: "Cara Dapat Dividen BBRI 2026: Jadwal, Jumlah, dan Panduan...",
  },
];

const RIGHT_BLOGS = [
  {
    href: "/blog/news-analysis/dividen-saham-sido",
    rightTitleText: "Berapa Harga 1 Lot Saham SIDO? Cek Hitungannya di Sini",
    image: "muqlofsftngphe1b01c_SIDO-logo.webp",
  },
  {
    href: "/blog/news-analysis/dividen-saham-giaa",
    rightTitleText: "Harga 1 Lot Saham GIAA (Garuda) & Status Dividen",
    image: "muqm7duvygqfnaf2yd_GIAA-logo.webp",
  },
  {
    href: "/blog/news-analysis/dividen-saham-icbp",
    rightTitleText: "Berapa Harga 1 Lot Saham ICBP? Cek Hitungannya di Sini",
    image: "muqfwmpu9618jd3jhq6_ICPB-logo.webp",
  },
];

export function WebNews() {
  return (
    <div className="main-container">
      <div className={webNewsStyles.blogContainer}>
        <div className={webNewsStyles.leftContainer}>
          <div className={cn(breadcrumbsStyles.breadcrumbContainer, breadcrumbsStyles.topMargin)}>
            {LINKS.map((item, index) => (
              <span key={index}>{item.span}</span>
            ))}
          </div>
          <div className={webNewsStyles.blogsSection}>
            {LINKS_2.map((item, index) => (
              <div key={index}>
                <PageLink className={linkStyles.link} href={item.href}>
                  <div className={newsWebCardStyles.cardContainer}>
                    <div className={newsWebCardStyles.blogContainer}>
                      <div className={newsWebCardStyles.blogContent}>
                        <div className={newsWebCardStyles.tickerDate}>
                          <div className={newsWebCardStyles.tagText}>pluang insight</div>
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
          <div className={webNewsStyles.paginationContainer}>
            <Pager page={1} pages={490} href={(page) => `/akademi/berita-analisis?page=${page}`} />
          </div>
        </div>
        <div className={webNewsStyles.rightContainer}>
          <div className={webNewsStyles.recommendedArticlesSection}>
            <div className={webNewsStyles.recommendedTitle}>Rekomendasi Artikel</div>
            <div className={recommendedArticlesStyles.container} style={{ "--right-icon-url": "url(\"/sites/pluang/pages/chevronRight.webp\")" } as CSSProperties}>
              <Carousel options={{ perMove: 1, arrows: true, autoplay: false, type: "loop", gap: "1rem", speed: 400, pauseOnFocus: true, perPage: 1, interval: 450, pagination: true }}>
                {LINKS_3.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={linkStyles.link} href={item.href}>
                      <div className={cn("cursor", rightSliderCardStyles.container, recommendedArticlesStyles.card)} style={{ "--pl": "0", "--pr": "0" } as CSSProperties}>
                        <div className={rightSliderCardStyles.wrapper}>
                          <div className={rightSliderCardStyles.imageWrapper}>
                            <PageImage className={cn("nativeImage show-small", rightSliderCardStyles.cardImage)} file={item.image} width={"95%"} height={165} alt="cards" fit="none" />
                            <div style={{ maxWidth: 310, maxHeight: 165, overflow: "hidden" }}>
                              <PageImage className={cn("hide-small", rightSliderCardStyles.cardImage)} file={item.image} width={310} height={165} alt="cards" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </div>
                            <span className={rightSliderCardStyles.rightTagPosition}><span className={rightSliderCardStyles.tagText}>pluang insight</span></span>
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
          <div className={webNewsStyles.recommendedArticlesSection}>
            <div className={webNewsStyles.recommendedTitle}>Rekomendasi Topik</div>
            <PageLink className={cn(linkStyles.link, recommendedTagStyles.tagLink)} href="/akademi/tags/saham AS weekly">saham AS weekly</PageLink>
            <PageLink className={cn(linkStyles.link, recommendedTagStyles.tagLink)} href="/akademi/tags/crypto">crypto</PageLink>
          </div>
          <div className={webNewsStyles.popularArticlesSection}>
            <div className={webNewsStyles.recommendedTitle}>Artikel Populer</div>
            <div className={webNewsStyles.rightBlogs}>
              <PageLink className={linkStyles.link} href="/blog/news-analysis/saham-rp1-aturan-ara-arb-baru">
                <div className={newsWebCardStyles.cardContainer}>
                  <div className={newsWebCardStyles.blogContainer}>
                    <div className={cn(newsWebCardStyles.blogContent, webNewsStyles.rightBlogContainer)}>
                      <div className={newsWebCardStyles.tickerDate}>
                        <div className={newsWebCardStyles.tagText}>pluang insight</div>
                      </div>
                      <div className={cn(newsWebCardStyles.titleText, webNewsStyles.rightTitleText)}>Saham Rp1 di BEI: Aturan Baru ARA ARB dan Dampaknya</div>
                    </div>
                    <div className={cn(newsWebCardStyles.image, webNewsStyles.imageContainer)}>
                      <PageImage file="muw6284oiq4e3foguef_saham-rp1-aturan-ara-arb-baru.webp" width={234} height={122} alt="news card image" fit="none" />
                    </div>
                  </div>
                </div>
              </PageLink>
            </div>
            {RIGHT_BLOGS.map((item, index) => (
              <div key={index} className={webNewsStyles.rightBlogs}>
                <PageLink className={linkStyles.link} href={item.href}>
                  <div className={newsWebCardStyles.cardContainer}>
                    <div className={newsWebCardStyles.blogContainer}>
                      <div className={cn(newsWebCardStyles.blogContent, webNewsStyles.rightBlogContainer)}>
                        <div className={newsWebCardStyles.tickerDate} />
                        <div className={cn(newsWebCardStyles.titleText, webNewsStyles.rightTitleText)}>{item.rightTitleText}</div>
                      </div>
                      <div className={cn(newsWebCardStyles.image, webNewsStyles.imageContainer)}>
                        <PageImage file={item.image} width={234} height={122} alt="news card image" fit="none" />
                      </div>
                    </div>
                  </div>
                </PageLink>
              </div>
            ))}
            <div className={webNewsStyles.rightBlogs}>
              <PageLink className={linkStyles.link} href="/blog/news-analysis/nfp-tingkat-pengangguran-as">
                <div className={newsWebCardStyles.cardContainer}>
                  <div className={newsWebCardStyles.blogContainer}>
                    <div className={cn(newsWebCardStyles.blogContent, webNewsStyles.rightBlogContainer)}>
                      <div className={newsWebCardStyles.tickerDate}>
                        <div className={newsWebCardStyles.tagText}>pluang insight</div>
                      </div>
                      <div className={cn(newsWebCardStyles.titleText, webNewsStyles.rightTitleText)}>NFP dan Tingkat Pengangguran AS: Cara Membaca Datanya</div>
                    </div>
                    <div className={cn(newsWebCardStyles.image, webNewsStyles.imageContainer)}>
                      <PageImage file="muqq13rgj46tzeifvui_nfp-tingkat-pengangguran-as.webp" width={234} height={122} alt="news card image" fit="none" />
                    </div>
                  </div>
                </div>
              </PageLink>
            </div>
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
