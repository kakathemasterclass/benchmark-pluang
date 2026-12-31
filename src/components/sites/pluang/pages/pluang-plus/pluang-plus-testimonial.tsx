import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import pluangPlusTestimonialStyles from "./pluang-plus-testimonial.module.css";
import testimonialCardStyles from "../../shared/styles/testimonial-card.module.css";

const CONTAINERS = [
  {
    description: "App Pluang praktis, lengkap, dan memuaskan. Adanya fitur RM sangat membantu sekali dalam bertransaksi dan juga rekomendasi pembelian saham.",
    image: "willyAvatar.webp",
    alt: "Willy",
  },
  {
    description: "Pluang membuat investasi menjadi lebih mudah dan pengelolaan serta strategi investasi menjadi lebih simpel dengan beragam aset.",
    image: "dianAvatar.webp",
    alt: "Dian",
  },
  {
    description: "Aplikasi Pluang sangat mudah digunakan untuk membeli dan menjual aset digital.",
    image: "anderiasAvatar.webp",
    alt: "Anderias",
  },
  {
    description: "App Pluang sangat mudah dimengerti dan dipergunakan, apalagi ratenya cukup bagus.",
    image: "marcelloAvtar.webp",
    alt: "Marcello",
  },
  {
    description: "Pluang merupakan aplikasi yang mampu memberikan banyak alternatif cuan bagi penggunanya.",
    image: "abdoelAvatar.webp",
    alt: "Abdoel",
  },
];

export function PluangPlusTestimonial() {
  return (
    <div className={pluangPlusTestimonialStyles.container}>
      <div className={pluangPlusTestimonialStyles.titleWrapper}>
        <div className={pluangPlusTestimonialStyles.title}>Dipercaya oleh 13+ juta investor</div>
      </div>
      <div className={pluangPlusTestimonialStyles.sliderWrapper}>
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
