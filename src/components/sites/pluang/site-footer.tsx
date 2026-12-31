import { AssetImage } from "./asset-image";
import {
  COMPANY_DESCRIPTION,
  FOOTER_MENU,
  LICENCE_NOTES,
  RISK_NOTES,
  SEO_PARAGRAPHS,
  TRADING_RULES,
} from "./footer-content";
import {
  FacebookIcon,
  InstagramIcon,
  LaurelIcon,
  LinkedinIcon,
  LogoIcon,
  TiktokIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./icons";
import { APP_URL, FOOTER_ID, sourceUrl } from "./links";
import { NewsletterForm } from "./newsletter-form";
import styles from "./site-footer.module.css";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/pluang_id/", Icon: InstagramIcon },
  { label: "Tiktok", href: "https://www.tiktok.com/@pluang_id/", Icon: TiktokIcon },
  { label: "Twitter", href: "https://twitter.com/pluang_id", Icon: TwitterIcon },
  { label: "Youtube", href: "https://www.youtube.com/channel/UCpjlE1ViXGf_3WyNYpophrw", Icon: YoutubeIcon },
  { label: "Linkedin", href: "https://www.linkedin.com/company/pluang/", Icon: LinkedinIcon },
  { label: "Facebook", href: "https://www.facebook.com/pluang.id/", Icon: FacebookIcon },
];

const STORES = [
  { score: "4,8", reviews: "127,4rb ulasan di Play Store", file: "googlePlayBadge.webp", width: 567, alt: "Dapatkan di Google Play" },
  { score: "4,6", reviews: "13,5rb ulasan di App Store", file: "appStoreBadge.webp", width: 500, alt: "Download di App Store" },
];

const LEGAL_LINKS = [
  { label: "Syarat & Ketentuan", path: "/tnc/bsc-terms" },
  { label: "Kebijakan Privasi", path: "/tnc/privacy-policy" },
  { label: "Lisensi dan Keamanan", path: "/keamanan" },
];

const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

export function SiteFooter() {
  return (
    <footer id={FOOTER_ID} className={styles.wrap}>
      <section className={styles.seo}>
        <h2>Trading dan Investasi dengan Super App Investasi #1</h2>
        {SEO_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.brand}>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- matches the source's full reload to the top */}
            <a href="/" className={styles.logo} aria-label="Pluang">
              <LogoIcon />
            </a>
            <div className={styles.socials}>
              {SOCIALS.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav className={styles.menu} aria-label="Navigasi footer">
            {FOOTER_MENU.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.path ? <a href={sourceUrl(link.path)}>{link.label}</a> : <span>{link.label}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className={styles.app}>
            <div className={styles.stores}>
              {STORES.map((store) => (
                <div key={store.file}>
                  <div className={styles.score}>
                    <LaurelIcon />
                    {store.score}
                    <LaurelIcon />
                  </div>
                  <p className={styles.reviews}>{store.reviews}</p>
                  <a href={APP_URL} target="_blank" rel="noreferrer" className={styles.badge}>
                    <AssetImage file={store.file} width={store.width} height={167} alt={store.alt} />
                  </a>
                </div>
              ))}
              <div className={styles.qr}>
                <AssetImage file="qrcode.webp" width={96} height={96} alt="Kode QR untuk mengunduh aplikasi Pluang" />
                <span>Scan kode QR untuk download Pluang di Android dan iOS.</span>
              </div>
            </div>
            <NewsletterForm />
          </div>

          <div className={styles.legal}>
            <div className={styles.legalLinks}>
              {LEGAL_LINKS.map((link) => (
                <a key={link.path} href={sourceUrl(link.path)}>
                  {link.label}
                </a>
              ))}
            </div>
            <div className={styles.assets}>
              <span>Daftar Aset</span>
              <ul className={styles.letters}>
                {LETTERS.map((letter) => (
                  <li key={letter}>
                    <a href={sourceUrl(`/explore/search?query=${letter}`)}>{letter}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.notes}>
            <p>{COMPANY_DESCRIPTION}</p>
            <ul>
              {LICENCE_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            {RISK_NOTES.map((note) => (
              <p key={note}>{note}</p>
            ))}
            <div className={styles.rules}>
              <h3>Peraturan Perdagangan menurut Kelas Aset:</h3>
              {TRADING_RULES.map((rule, index) => (
                <span key={rule.path}>
                  {rule.prefix} <a href={sourceUrl(rule.path)}>{rule.label}</a>
                  {index === TRADING_RULES.length - 1 ? "." : ", "}
                </span>
              ))}
            </div>
            <p className={styles.riplay}>
              Baca <a href={sourceUrl("/tnc/bsc-riplay-general")}>Ringkasan Informasi Produk Dan/Atau Layanan (RIPLAY)</a> untuk PT Bumi Santosa Cemerlang.
            </p>
            <address className="not-italic">
              The Plaza Office Tower Lantai 15 Unit 15B-C, Jl. MH Thamrin Kav 28-30, Gondangdia, Menteng, Jakarta Pusat, DKI Jakarta, 10350
            </address>
            <p className={styles.copyright}>© 2026 Pluang. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
