"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PAGE_ASSETS, PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import sliderStyles from "./fade-slider.module.css";
import downloadStyles from "../../shared/styles/download-button-modal.module.css";
import styles from "./pluang-plus-banner.module.css";
import buttonStyles from "../../shared/styles/custom-button.module.css";

const SLIDES = [
  { title: "You Are", highlight: "Your Own Class", text: "Supercharge the trader in you effortlessly with Pluang Plus." },
  { title: "Trading Made", highlight: "Personal", text: "Layanan personal kami siap membantu berbagai kebutuhan transfer dana dan penyelesaian keluhan." },
  { title: "Trading Made", highlight: "Optimal", text: "Raih potensi keuntungan lebih tinggi dalam trading kamu dengan biaya transaksi yang lebih hemat." },
  { title: "Trading Made", highlight: "Social", text: "Perkaya pengalaman trading kamu bersama komunitas." },
];

/** Fading slides. Like the source, they start moving once the pointer has left the banner. */
export function PluangPlusBanner() {
  const [held, setHeld] = useState(true);
  const [active, setActive] = useActiveStep(SLIDES.length, 3000, held);

  return (
    <div className={styles.bannerWrapper}>
      <div className={styles.carouselWrapper}>
        <div className={sliderStyles.fadeSlider}>
          <div className={sliderStyles.slide} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
            {SLIDES.map((slide, index) => (
              <div key={slide.highlight} className={index === active ? sliderStyles.show : sliderStyles.notShow}>
                <div className={styles.carouselItem}>
                  <picture className={styles.imageGradient}>
                    <source media="(max-width: 600px)" srcSet={`${PAGE_ASSETS}/superchargedMobileBanner${index + 1}.webp`} width={1440} height={913} />
                    <source media="(max-width: 900px)" srcSet={`${PAGE_ASSETS}/superchargedTabletBanner${index + 1}.webp`} width={1440} height={600} />
                    <PageImage file={`superchargedDeskBanner${index + 1}.webp`} width={1440} height={768} alt="" loading={index === 0 ? "eager" : "lazy"} />
                  </picture>
                  <div className={styles.bannerItemWrapper}>
                    <div className={styles.bannersWrapper}>
                      <div className={styles.bannerContent}>
                        <h1 className={styles.bannerTitle}>
                          {slide.title}
                          <br />
                          <span className={styles.bannerTitleHighlight}>{slide.highlight}</span>
                        </h1>
                        <p className={styles.bannerDescription}>{slide.text}</p>
                        <div className={styles.buttonContainer}>
                          <div className={styles.plusBtn}>
                            <div className={downloadStyles.linkWrapperContainer}>
                              <PageLink className={downloadStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                                <DownloadButton className={cn(buttonStyles.button, downloadStyles.outlineBtn)}>Download</DownloadButton>
                              </PageLink>
                              <DownloadButton className={cn(buttonStyles.button, buttonStyles.buttonOutlined, downloadStyles.downloadButtonDesktop)}>Download</DownloadButton>
                            </div>
                          </div>
                          <div className={styles.exploreButton}>
                            <a
                              className={styles.exploreLink}
                              href="#explorePlus"
                              onClick={(event) => {
                                event.preventDefault();
                                document.getElementById("explorePlus")?.scrollIntoView({ behavior: "smooth" });
                              }}
                            >
                              Eksplor Pluang Plus
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={styles.bannerSticker}>
                        <PageImage file="stampTradersSupercharged.webp" width={302} height={140} alt="Traders Supercharged" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className={sliderStyles.paginationBox}>
              <div className={sliderStyles.paginationContainer}>
                <div className={sliderStyles.page}>
                  {SLIDES.map((slide, index) => (
                    <button key={slide.highlight} type="button" className={cn(sliderStyles.dot, index === active && sliderStyles.active)} aria-label={`Slide ${index + 1}`} aria-pressed={index === active} onClick={() => setActive(index)} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
