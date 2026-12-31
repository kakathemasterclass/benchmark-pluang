import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import goldProductPageDetailStyles from "./gold-product-page-detail.module.css";
import testimonialCardStyles from "../../shared/styles/testimonial-card.module.css";

const CONTAINERS = [
  { description: "Harga emas yang kompetitif, dengan spread terbaik.", image: "rifa-user-avtar.webp", alt: "Rifa" },
  { description: "Terpecaya karena saldo emas bisa dicetak menjadi emas fisik ANTAM.", image: "abdul-user-avtar.webp", alt: "Abdul" },
  { description: "Sangat mudah untuk mulai berinvestasi emas", image: "teddy-user-avatar.webp", alt: "Teddy" },
];

export function GoldProductPageDetail() {
  return (
    <div className={goldProductPageDetailStyles.container}>
      <div className={goldProductPageDetailStyles.titleWrapper}>
        <h2 className={goldProductPageDetailStyles.title}>Dipercaya oleh 13+ juta investor</h2>
      </div>
      <div className={goldProductPageDetailStyles.sliderWrapper}>
        <Carousel options={{ type: "loop", gap: "1rem", perPage: 3, drag: "free", autoScroll: true, breakpoints: {"900":{"perPage":1}} }}>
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
