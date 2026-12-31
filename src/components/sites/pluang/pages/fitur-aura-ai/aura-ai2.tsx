import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import auraSliderStyles from "./aura-slider.module.css";
import auraAiStyles from "./aura-ai.module.css";

const ORBIT_CARDS = [
  {
    image: "auraAnalysis.webp",
    alt: "Ikon analisis - Analisis sederhana, didukung oleh AI",
    cardTitle: "Analisis semakin simpel dengan dukungan AI",
    cardDescription: "Insight pasar berbasis AI untuk keputusan investasi dan trading yang lebih baik. Tersedia 24/7 untuk 1.000+ aset.",
  },
  {
    image: "auraTap.webp",
    alt: "Ikon ketuk - Satu ketukan, tampilan 360 penuh",
    cardTitle: "Satu ketukan untuk gambaran lengkap",
    cardDescription: "Fundamental. Teknikal. Valuasi. Sentimen. Dapatkan pandangan 360° atas aset pilihanmu hanya dengan satu ketukan. Tanpa prompt apa pun.",
  },
  {
    image: "auraInsights.webp",
    alt: "Ikon jam - Wawasan untuk pasar dinamis",
    cardTitle: "Insight dinamis untuk pasar yang dinamis",
    cardDescription: "Pasar terus bergerak, begitu juga dengan analisis kami. Selalu diperbarui agar kamu selalu update dengan yang terbaru.",
  },
];

const MOBILE_SLIDES: { className: string; className2?: string; image: string; alt: string; title: string; description: string }[] = [
  {
    className: auraSliderStyles.mobileSlide,
    image: "clarityIcon.webp",
    alt: "Ikon kejelasan di Pluang Aura AI",
    title: "Satu tempat untuk semua insight",
    description: "Dapatkan informasi terbaru untuk membantu keputusan investasi dan trading-mu tanpa harus membuka banyak tab.",
  },
  {
    className: auraSliderStyles.active,
    className2: auraSliderStyles.fullWidth,
    image: "unlockDeeper.webp",
    alt: "Ikon pemahaman mendalam di Pluang Aura AI",
    title: "Dapatkan insight lengkap dengan AI",
    description: "Pahami semua aspek dari setiap aset dengan analisis fundamental, teknikal, dan tren pasar lainnya.",
  },
];

export function AuraAI2() {
  return (
    <div className={auraAiStyles.simplifiedWrapper}>
      <div className={auraAiStyles.orbitCenter}>
        <div className={auraAiStyles.orbitWrapper}>
          <div className={auraAiStyles.orbit}>
            <video style={{ width: "100%", height: "auto" }} autoPlay loop muted playsInline>
              <source src="/sites/pluang/pages/OrbItAnimation.webm" type="video/webm" />
              <source src="/sites/pluang/pages/OrbItAnimation.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
        <div className={auraAiStyles.orbitCardWrapper}>
          {ORBIT_CARDS.map((item, index) => (
            <div key={index} className={auraAiStyles.orbitCard}>
              <PageImage file={item.image} width={80} height={80} alt={item.alt} />
              <div className={auraAiStyles.cardTitle}>{item.cardTitle}</div>
              <div className={auraAiStyles.cardDescription}>{item.cardDescription}</div>
            </div>
          ))}
        </div>
        <div>
          <div className={auraSliderStyles.marketSlideWrapper}>
            <div className={cn("body-container", auraSliderStyles.containerSlider)}>
              <div className={cn("lora-font", auraSliderStyles.title)}>Pertama di Indonesia: Insight Pasar berbasis AI</div>
              <div className={auraSliderStyles.sliderWrapper}>
                <div className={cn(auraSliderStyles.thumbCard, auraSliderStyles.desktopSlide)}>
                  <div className={auraSliderStyles.progressBar}>
                    <div className={auraSliderStyles.progressFill} />
                  </div>
                  <PageImage file="clarityIcon.webp" width={80} height={80} alt="Ikon kejelasan di Pluang Aura AI" />
                  <div className={auraSliderStyles.title}>Satu tempat untuk semua insight</div>
                  <div className={auraSliderStyles.description}>Dapatkan informasi terbaru untuk membantu keputusan investasi dan trading-mu tanpa harus membuka banyak tab.</div>
                </div>
                <div className={auraSliderStyles.sliderBox}>
                  <PageImage className={auraSliderStyles.sliderImage} file="impactSlide_two.webp" width={369} height={600} alt="MARKET_INSIGHT_UNLOCK_DIPPER" />
                </div>
                {MOBILE_SLIDES.map((item, index) => (
                  <div key={index} className={cn(auraSliderStyles.thumbCard, item.className)}>
                    <div className={auraSliderStyles.progressBar}>
                      <div className={cn(auraSliderStyles.progressFill, item.className2)} />
                    </div>
                    <PageImage file={item.image} width={80} height={80} alt={item.alt} />
                    <div className={auraSliderStyles.title}>{item.title}</div>
                    <div className={auraSliderStyles.description}>{item.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={cn("body-container", auraAiStyles.marketNotes)}>
          <div className={auraAiStyles.notes}>*Seluruh data yang ditampilkan hanya untuk tujuan ilustrasi.</div>
          <div className={auraAiStyles.notes}>Disclaimer: Analisis berbasis AI ini hanya ditujukan untuk informasi umum, bukan merupakan saran investasi atau rekomendasi untuk membeli atau menjual aset. Hasil analisis dibuat secara otomatis dari data pasar dan sumber pihak ketiga, sehingga bisa mengandung kesalahan, keterlambatan, kelalaian, atau estimasi probabilistik. Kamu tidak dianjurkan untuk hanya mengandalkan data ini. Tetap lakukan riset sendiri sebelum mengambil keputusan investasi. Pluang dan/atau afiliasinya tidak bertanggung jawab atas kerugian atau konsekuensi apa pun yang timbul dari penggunaan data ini.</div>
        </div>
      </div>
    </div>
  );
}
