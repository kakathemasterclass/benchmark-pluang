"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ButtonArrowIcon, ChevronIcon, FlagEnIcon, FlagIdIcon, LogoIcon, MenuDotsIcon, ScanIcon } from "./icons";
import { APP_URL, TRADE_URL, sourceUrl } from "./links";
import { NAV_ITEMS, type NavEntry, type NavGroup } from "./nav-content";
import { PageLink } from "./shared/page-link";
import styles from "./header.module.css";

function MenuEntry({ entry }: { entry: NavEntry }) {
  const content = (
    <>
      {entry.icon && (
        <Image src={`/sites/pluang/icons/${entry.icon}.svg`} alt="" width={32} height={32} className={styles.entryIcon} unoptimized />
      )}
      <span className={styles.entryText}>
        <span className={styles.entryTitle}>
          {entry.title}
          {entry.isNew && <span className={styles.new}>Baru</span>}
          {entry.badge && <span className={styles.badge}>{entry.badge}</span>}
        </span>
        {entry.description && <span className={styles.description}>{entry.description}</span>}
      </span>
    </>
  );
  if (!entry.path) return <div className={cn(styles.entry, styles.upcoming)}>{content}</div>;
  return (
    <PageLink href={entry.path} className={styles.entry}>
      {content}
    </PageLink>
  );
}

function MenuPanel({ id, menu, groups }: { id: string; menu: string; groups: NavGroup[] }) {
  return (
    <div id={id} className={styles.panel} data-menu={menu}>
      <div className={styles.inner}>
        {groups.map((group) => (
          <section key={group.label} className={styles.group}>
            <div className={styles.groupLabel}>{group.label}</div>
            <div className={cn(styles.entries, styles[group.variant])} style={{ "--rows": group.rows } as React.CSSProperties}>
              {group.entries.map((entry) => (
                <MenuEntry key={entry.title} entry={entry} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function LanguageLink() {
  return (
    <span className={styles.chip}>
      <a href={sourceUrl("/en")} className={styles.language} title="English" aria-label="English">
        <FlagEnIcon className={styles.flag} />
        <FlagIdIcon className={styles.flagActive} />
      </a>
    </span>
  );
}

function ScanQr() {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.chip} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className={styles.scan}
        aria-label="Scan kode QR untuk download Pluang di Android dan iOS."
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        <ScanIcon />
      </button>
      {open && (
        <div className={styles.qrCard} role="tooltip">
          <div className={styles.qrFrame}>
            <AssetImage file="qrcode.webp" width={95} height={95} alt="Kode QR untuk unduh aplikasi Pluang" eager />
          </div>
          <p className={styles.qrText}>Scan kode QR untuk download Pluang di Android dan iOS.</p>
        </div>
      )}
    </div>
  );
}

/** "dark": over dark pages. "overlay": over a coloured hero, light panels. "solid": white bar. */
export type HeaderTheme = "dark" | "overlay" | "solid";

interface SiteHeaderProps {
  theme?: HeaderTheme;
  language?: boolean;
}

export function SiteHeader({ theme = "dark", language = true }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      setDrawerOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const activeMenu = NAV_ITEMS.find((item) => item.kind === "menu" && item.id === openMenu);

  return (
    <header
      className={cn(styles.shell, (scrolled || drawerOpen) && styles.scrolled)}
      data-theme={theme}
      data-opaque={!language || undefined}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className={styles.desktop}>
        <Link href="/" aria-label="Pluang">
          <LogoIcon className={styles.logo} />
        </Link>
        <div className={styles.menu}>
          <nav className={styles.items} aria-label="Utama">
            {NAV_ITEMS.map((item) =>
              item.kind === "link" ? (
                <PageLink key={item.label} href={item.path} className={styles.link} onMouseEnter={() => setOpenMenu(null)}>
                  {item.label}
                </PageLink>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={openMenu === item.id}
                  aria-controls={`nav-menu-${item.id}`}
                  onMouseEnter={() => setOpenMenu(item.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    setOpenMenu(openMenu === item.id ? null : item.id);
                  }}
                  onClick={() => setOpenMenu(item.id)}
                >
                  <span className={styles.triggerLabel}>{item.label}</span>
                  <ChevronIcon className={cn(styles.chevron, openMenu === item.id && styles.open)} />
                </button>
              ),
            )}
            <PageLink href="/pluang-plus" className={styles.plus} onMouseEnter={() => setOpenMenu(null)}>
              Pluang+
            </PageLink>
          </nav>
          <div className={styles.actions}>
            {language && <LanguageLink />}
            <ScanQr />
            <a href={TRADE_URL} target="_blank" rel="noreferrer" className={styles.trade}>
              Trading di Web
            </a>
          </div>
        </div>
        {activeMenu?.kind === "menu" && (
          <MenuPanel id={`nav-menu-${activeMenu.id}`} menu={activeMenu.id} groups={activeMenu.groups} />
        )}
      </div>

      <div className={styles.drawerClip}>
        <nav id="mobile-menu" className={cn(styles.drawer, drawerOpen && styles.drawerOpen)} aria-label="Menu" aria-hidden={!drawerOpen}>
          {NAV_ITEMS.map((item) => {
            if (item.kind === "link") {
              return (
                <PageLink key={item.label} href={item.path} className={styles.drawerRow}>
                  {item.label}
                </PageLink>
              );
            }
            const expanded = openSection === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  className={styles.drawerRow}
                  aria-expanded={expanded}
                  aria-controls={`mobile-menu-${item.id}`}
                  onClick={() => setOpenSection(expanded ? null : item.id)}
                >
                  {item.label}
                  <ChevronIcon className={cn(expanded && styles.open)} />
                </button>
                {expanded && (
                  <div className={styles.submenu}>
                    <MenuPanel id={`mobile-menu-${item.id}`} menu={item.id} groups={item.groups} />
                  </div>
                )}
              </div>
            );
          })}
          <PageLink href="/pluang-plus" className={styles.drawerRow}>
            Pluang+
          </PageLink>
          <a href={APP_URL} target="_blank" rel="noreferrer" className={styles.download}>
            Download Aplikasi
            <ButtonArrowIcon />
          </a>
        </nav>
      </div>
      <div className={styles.mobile}>
        <Link href="/" aria-label="Pluang">
          <LogoIcon className={styles.logo} />
        </Link>
        <div className={styles.actions}>
          {language && <LanguageLink />}
          <a href={TRADE_URL} target="_blank" rel="noreferrer" className={styles.trade}>
            Trading di Web
          </a>
          <button
            type="button"
            className={styles.toggle}
            aria-label={drawerOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={drawerOpen}
            aria-controls="mobile-menu"
            onClick={() => setDrawerOpen((value) => !value)}
          >
            <MenuDotsIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
