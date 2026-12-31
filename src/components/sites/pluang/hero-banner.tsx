import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ButtonArrowIcon, StarIcon } from "./icons";
import { APP_URL, TRADE_URL } from "./links";
import { LogoMarquee } from "./logo-marquee";
import { ShaderCanvas } from "./shader-canvas";
import { HERO_BANDS } from "./shaders";
import styles from "./hero.module.css";

const LICENCES = [
  { file: "cfxLogoGray.webp", alt: "Logo CFX", width: 144 },
  { file: "cciLogoGray.webp", alt: "Logo CCI", width: 144 },
  { file: "jfxLogoGray.webp", alt: "Logo JFX", width: 142 },
  { file: "kbiLogoGray.webp", alt: "Logo KBI", width: 142 },
  { file: "icdxLogoGray.webp", alt: "Logo ICDX", width: 144 },
  { file: "indoClearLogoGray.webp", alt: "Logo Indonesia Clearing House", width: 142 },
];

export function HeroBanner() {
  return (
    <>
      <section className={styles.hero}>
        <ShaderCanvas fragment={HERO_BANDS} className={styles.canvas} />
        <div className={styles.content}>
          <div className={styles.copy}>
            <div className={styles.rating}>
              <div>Dipercaya 13+ juta investor</div>
              <div className={styles.rank}>
                <StarIcon />
                Rating 4,8/5
              </div>
            </div>
            <h1 className={styles.title}>
              Satu Aplikasi untuk <br />
              Semua Trading &amp; Investasi
            </h1>
            <p className={styles.subtitle}>
              Kelola investasimu di Pluang: Saham Indonesia, Saham AS, Crypto, Emas, dan komoditas lainnya.
            </p>
            <div className={styles.ctas}>
              <a href={TRADE_URL} className={cn(styles.cta, styles.ctaDesktop)}>
                Investasi Sekarang
                <ButtonArrowIcon />
              </a>
              <a href={APP_URL} target="_blank" rel="noreferrer" className={cn(styles.cta, styles.ctaMobile)}>
                Download App
                <ButtonArrowIcon />
              </a>
            </div>
          </div>
          <div className={styles.stageWrap}>
            <div className={styles.stage}>
              <AssetImage file="displayIdMackbook.webp" width={1128} height={861} alt="Platform trading web Pluang di layar desktop" className={styles.macbook} eager />
              <AssetImage file="iPhoneDisplayId.webp" width={360} height={738} alt="Aplikasi Pluang menampilkan halaman detail saham Indonesia" className={styles.phone} eager />
              <AssetImage file="claudeGraphicsId.webp" width={721} height={394} alt="Agen AI Pluang menjawab perintah trading" className={styles.agent} eager />
            </div>
            <span className={styles.fade} />
          </div>
        </div>
      </section>
      <section className={styles.licences}>
        <h2>Grup Pluang berizin dan diawasi oleh OJK, Bappebti, dan/atau Bank Indonesia.</h2>
        <LogoMarquee className={styles.logos}>
          {LICENCES.map((logo) => (
            <AssetImage key={logo.file} file={logo.file} width={logo.width} height={80} alt={logo.alt} />
          ))}
        </LogoMarquee>
      </section>
    </>
  );
}
