import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import {
  COMPANY_DESCRIPTION,
  FOOTER_MENU,
  LICENCE_NOTES,
  RISK_NOTES,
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
import { APP_URL, FOOTER_ID } from "./links";
import { PageLink } from "./shared/page-link";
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

export interface SeoSection {
  title?: string;
  text: string;
}

interface SiteFooterProps {
  /** Page-specific copy above the footer. Most pages have none. */
  seo?: SeoSection[];
  /** Akademi and promo pages: more room between lines and no glow along the top. */
  academy?: boolean;
}

export function SiteFooter({ seo, academy = false }: SiteFooterProps) {
  return (
    <footer id={FOOTER_ID} className={cn(styles.wrap, academy ? styles.academy : styles.glow)}>
      {seo && (
        <section className={styles.seo}>
          <div className={styles.seoHeading}>Trading dan Investasi dengan Super App Investasi #1</div>
          {seo.map(({ title, text }) => (
            <Fragment key={text}>
              {title && <h2>{title}</h2>}
              <p>{text}</p>
            </Fragment>
          ))}
        </section>
      )}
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
                      {link.path ? <PageLink href={link.path}>{link.label}</PageLink> : <span>{link.label}</span>}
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
                <PageLink key={link.path} href={link.path}>
                  {link.label}
                </PageLink>
              ))}
            </div>
            <div className={styles.assets}>
              <span>Daftar Aset</span>
              <ul className={styles.letters}>
                {LETTERS.map((letter) => (
                  <li key={letter}>
                    <PageLink href={`/explore/search?query=${letter}`}>{letter}</PageLink>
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
                  {rule.prefix} <PageLink href={rule.path}>{rule.label}</PageLink>
                  {index === TRADING_RULES.length - 1 ? "." : ", "}
                </span>
              ))}
            </div>
            <p className={styles.riplay}>
              Baca <PageLink href="/tnc/bsc-riplay-general">Ringkasan Informasi Produk Dan/Atau Layanan (RIPLAY)</PageLink> untuk PT Bumi Santosa Cemerlang.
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
