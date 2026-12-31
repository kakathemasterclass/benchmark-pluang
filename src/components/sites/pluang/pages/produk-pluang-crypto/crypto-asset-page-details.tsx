import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import cryptoAssetPageDetailsStyles from "./crypto-asset-page-details.module.css";
import testimonialCardStyles from "../../shared/styles/testimonial-card.module.css";

const CONTAINERS = [
  {
    description: "Selama pakai Pluang, investasi saya di kripto mudah dan nyaman, dan always cuan. Fiturnya mudah dipahami, mulai dari withdraw yang gratis tanpa biaya, sampai UI yang bagus dan menarik. Terima kasih Pluang.",
    image: "ahmad-user-avatar.webp",
    alt: "Ahmad Haromain",
  },
  {
    description: "Aplikasinya mudah digunakan, tampilan portofolionya bagus, dan ada berbagai macam produk investasi. Pelayanan tim customer service-nya memuaskan dan ada banyak reward.",
    image: "eric-user-avtar.webp",
    alt: "Eric Gunawan",
  },
  {
    description: "Pluang merupakan platform investasi yang bagus, terlebih sekarang banyak sistem yang berubah. Semoga kedepannya Pluang bisa bertambah usernya, dan bisa bertambah lagi fitur-fitur seperti staking dan collateral.",
    image: "aswin-user-avatar.webp",
    alt: "Aswin Yudhoyono Lazuardian",
  },
];

export function CryptoAssetPageDetails() {
  return (
    <div className={cryptoAssetPageDetailsStyles.container}>
      <div className={cryptoAssetPageDetailsStyles.titleWrapper}>
        <h2 className={cryptoAssetPageDetailsStyles.title}>Dipercaya oleh 13+ juta investor</h2>
      </div>
      <div className={cryptoAssetPageDetailsStyles.sliderWrapper}>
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
