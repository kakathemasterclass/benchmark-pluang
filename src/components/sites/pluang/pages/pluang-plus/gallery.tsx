import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import galleryStyles from "./gallery.module.css";
import galleryMobileStyles from "./gallery-mobile.module.css";
import galleryDesktopStyles from "./gallery-desktop.module.css";

const IMAGE_WRAPPER_ROUNDEDS = [
  { image: "clubGellary1.webp" },
  { image: "clubGellary2.webp" },
  { image: "clubGellary3.webp" },
];

const IMAGE_WRAPPER_ROUNDEDS_2 = [
  { image: "clubGellary4.webp" },
  { image: "clubGellary5.webp" },
  { image: "clubGellary6.webp" },
];

const GALLERY_SECTIONS: { className?: string; sectionTitle: string; imageItems: { image: string }[] }[] = [
  {
    sectionTitle: "2023 Pluang Plus Dine & Connect",
    imageItems: [
      { image: "clubGellary1.webp" },
      { image: "clubGellary2.webp" },
      { image: "clubGellary3.webp" },
    ],
  },
  {
    className: galleryDesktopStyles.secondSection,
    sectionTitle: "2024 Pluang Plus Iftar ",
    imageItems: [
      { image: "clubGellary4.webp" },
      { image: "clubGellary5.webp" },
      { image: "clubGellary6.webp" },
    ],
  },
];

export function Gallery() {
  return (
    <div className="body-container">
      <div className={galleryStyles.galleryHeading}>{"Tingkatkan perjalanan trading kamu dengan "}<span>Traders Club</span></div>
      <div className={galleryStyles.galleryDescription}>Bergabunglah dengan komunitas investor dan trader eksklusif kami! Dapatkan undangan khusus untuk acara online atau offline yang menambah wawasan dan networking.</div>
      <div className={galleryStyles.buttonWrapper}>
        <div>
          <div className={downloadButtonModalStyles.linkWrapperContainer}>
            <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
              <DownloadButton className={cn(customButtonStyles.button, downloadButtonModalStyles.outlineBtn)}>Download</DownloadButton>
            </PageLink>
            <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Download Aplikasi Pluang</DownloadButton>
          </div>
        </div>
      </div>
      <div className={galleryStyles.galleryMobile}>
        <div className={galleryMobileStyles.splideContainer}>
          <div className={galleryMobileStyles.headingWrapper}>
            <div className={galleryMobileStyles.heading}>{"2023 Pluang Plus Dine & Connect"}</div>
          </div>
          <Carousel options={{ perMove: 1, arrows: true, autoplay: false, type: "loop", gap: "1rem", speed: 2500, pauseOnFocus: true, perPage: 1, interval: 3000, pagination: true }}>
            {IMAGE_WRAPPER_ROUNDEDS.map((item, index) => (
              <CarouselSlide key={index}>
                <div className={galleryMobileStyles.imageWrapperRounded}>
                  <PageImage file={item.image} width={570} height={373} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
              </CarouselSlide>
            ))}
          </Carousel>
        </div>
        <div className={galleryMobileStyles.secondContainer}>
          <div className={galleryMobileStyles.headingWrapper}>
            <div className={galleryMobileStyles.heading}>2024 Pluang Plus Iftar</div>
          </div>
          <Carousel options={{ perMove: 1, arrows: true, autoplay: false, type: "loop", gap: "1rem", speed: 2500, pauseOnFocus: true, perPage: 1, interval: 3000, pagination: true }}>
            {IMAGE_WRAPPER_ROUNDEDS_2.map((item, index) => (
              <CarouselSlide key={index}>
                <div className={galleryMobileStyles.imageWrapperRounded}>
                  <PageImage file={item.image} width={570} height={373} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
              </CarouselSlide>
            ))}
          </Carousel>
        </div>
      </div>
      <div className={galleryStyles.galleryDesktop}>
        {GALLERY_SECTIONS.map((item, index) => (
          <div key={index} className={cn(galleryDesktopStyles.gallerySection, item.className)}>
            <div className={galleryDesktopStyles.sectionHeader}>
              <div className={galleryDesktopStyles.sectionTitle}>{item.sectionTitle}</div>
            </div>
            <div className={galleryDesktopStyles.imageContainer}>
              {item.imageItems.map((item, index) => (
                <div key={index} className={galleryDesktopStyles.imageItem}>
                  <PageImage file={item.image} width={413} height={295} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
