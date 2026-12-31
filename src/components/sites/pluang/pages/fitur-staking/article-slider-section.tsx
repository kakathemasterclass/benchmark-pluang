import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { LearnMoreTextIcon } from "../../shared/page-icons";
import stakingPageStyles from "./staking-page.module.css";
import articleSliderSectionStyles from "../../shared/styles/article-slider-section.module.css";

const CARD_LINKS = [
  {
    href: "/akademi/pelajari/staking-101/apa-itu-staking",
    image: "mr3b8jtkq89oa24knx_2026-06-09_PRODMKT_GTM_STAKING_EDU-BANNER.webp",
    articleTitle: "Apa itu Staking?",
    p: "Pelajari bagaimana kamu bisa mendapatkan reward dari koin-koin yang kamu miliki di Pluang! Baca Sekarang.",
  },
  {
    href: "/akademi/pelajari/staking-101/cara-staking-crypto-di-pluang",
    image: "mr3bc5egqvtsy5ol1o_2026-06-09_PRODMKT_GTM_STAKING_EDU-BANNER.webp",
    articleTitle: "Cara Staking dan Unstaking Crypto di Pluang",
    p: "Sudah tahu apa itu staking, tapi masih bingung cara mulainya di aplikasi Pluang? Baca selengkapnya di sini!",
  },
];

export function ArticleSliderSection() {
  return (
    <div className="body-container">
      <div className={articleSliderSectionStyles.container}>
        <div className={articleSliderSectionStyles.titleSection}>
          <h2 className={articleSliderSectionStyles.title}>Pelajari lebih lanjut tentang Staking</h2>
        </div>
        <div className={articleSliderSectionStyles.sliderSection}>
          <div className={articleSliderSectionStyles.sliderContainer}>
            <div className={articleSliderSectionStyles.sliderWrapper}>
              <Carousel options={{ arrows: true, type: "loop", gap: "1rem", perPage: 2, drag: "free", focus: 0, breakpoints: {"900":{"perPage":1}} }}>
                {CARD_LINKS.map((item, index) => (
                  <CarouselSlide key={index}>
                    <PageLink className={articleSliderSectionStyles.cardLink} href={item.href}>
                      <div className={cn(articleSliderSectionStyles.card, stakingPageStyles.cardContaner)}>
                        <div className={articleSliderSectionStyles.cardImage}>
                          <PageImage file={item.image} width={120} height={70} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                        </div>
                        <div className={cn("subtitle-1", articleSliderSectionStyles.cardTitle, stakingPageStyles.articleTitle)}>{item.articleTitle}</div>
                        <div className={cn(articleSliderSectionStyles.cardDescription, stakingPageStyles.articleTitle)}>
                          <p>{item.p}</p>
                        </div>
                        <div className={articleSliderSectionStyles.cardAction}>
                          <span className={articleSliderSectionStyles.learnMoreText}>Baca selengkapnya</span>
                          <LearnMoreTextIcon style={{ display: "block" }} />
                        </div>
                      </div>
                    </PageLink>
                  </CarouselSlide>
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
