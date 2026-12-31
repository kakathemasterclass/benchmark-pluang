import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import mutualFundTestmonialStyles from "./mutual-fund-testmonial.module.css";
import testimonialCardStyles from "../../shared/styles/testimonial-card.module.css";

const CONTAINERS = [
  {
    description: "\"Aplikasinya bagus untuk investasi, UI dan layanannya bagus, dan saya akan terus menggunakan Pluang untuk investasi reksa dana.\"",
    image: "filipe-avatar.webp",
    alt: "Filipe",
  },
  {
    description: "\"Interface-nya clean dan ramah pengguna, pembelian reksa dana juga mudah, semuanya gratis!\"",
    image: "hendra-avatar.webp",
    alt: "Hendra",
  },
  { description: "\"Banyak pilihan reksa dana yang bagus tanpa biaya tambahan.\"", image: "efraim-avatar.webp", alt: "Efraim" },
];

export function MutualFundTestmonial() {
  return (
    <div className={mutualFundTestmonialStyles.container}>
      <div className={mutualFundTestmonialStyles.titleWrapper}>
        <h2 className={mutualFundTestmonialStyles.title}>Dipercaya oleh 13+ juta investor</h2>
      </div>
      <div className={mutualFundTestmonialStyles.sliderWrapper}>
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
