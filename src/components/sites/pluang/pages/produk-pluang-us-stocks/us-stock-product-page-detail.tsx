import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import usStockProductPageDetailStyles from "./us-stock-product-page-detail.module.css";
import testimonialCardStyles from "../../shared/styles/testimonial-card.module.css";

const CONTAINERS = [
  {
    description: "Kelebihan Pluang tuh sekarang udah ada fitur Take Profit dan Stop Loss (Exit Strategy). Jadi, investasi saham Amerika bisa lebih santai. Gak perlu dipantengin terus!",
    image: "johan-avatar.webp",
    alt: "Johan",
  },
  {
    description: "Tampilan fitur Saham AS di Pluang mudah dimengerti, jadi enak untuk belajar jual beli Saham AS yang awalnya asing buat saya. Fitur Stop Loss dan Take Profitnya juga sangat membantu. Dijamin aman juga dari OJK dan Bappebti.",
    image: "frans-azio-avatar.webp",
    alt: "Dr. Frans Lazio",
  },
  {
    description: "Investasi saham AS menurut saya untungnya double, untung dari kenaikan harga sahamnya dan kenaikan dollarnya. Saya rutin investasi di Pluang apalagi beritanya juga update terus.",
    image: "Manik.webp",
    alt: "Manik",
  },
];

export function UsStockProductPageDetail() {
  return (
    <div className={usStockProductPageDetailStyles.container}>
      <div className={usStockProductPageDetailStyles.titleWrapper}>
        <h2 className={usStockProductPageDetailStyles.title}>Dipercaya oleh 13+ juta investor</h2>
      </div>
      <div className={usStockProductPageDetailStyles.sliderWrapper}>
        <Carousel options={{ type: "loop", gap: "1rem", perPage: 3, drag: "free", autoScroll: true, breakpoints: {"600":{"perPage":1},"900":{"perPage":2}} }}>
          {CONTAINERS.map((item, index) => (
            <CarouselSlide key={index}>
              <div className={testimonialCardStyles.container}>
                <div className={testimonialCardStyles.card}>
                  <div className={testimonialCardStyles.description}>{item.description}</div>
                  <div className={testimonialCardStyles.userSection}>
                    <div className={testimonialCardStyles.avatar}>
                      <PageImage file={item.image} width={52} height={52} alt={item.alt} />
                    </div>
                    <div className={testimonialCardStyles.userInfo}>
                      <span className={testimonialCardStyles.userName}>{item.alt}</span>
                      <PageImage className={testimonialCardStyles.stars} file="starFilledGroup.webp" width={24} height={24} alt="Aplikasi Pluang bintang 5 - platform investasi terbaik" />
                    </div>
                    <div className={testimonialCardStyles.quoteIcon}>
                      <PageImage file="quote.webp" width={52} height={52} alt="Aplikasi Pluang bintang 5 - platform investasi terbaik" />
                    </div>
                  </div>
                </div>
              </div>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
    </div>
  );
}
