"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AssetImage } from "./asset-image";
import { ArrowIcon } from "./icons";
import { PageLink } from "./shared/page-link";
import styles from "./invest-beyond.module.css";

interface ProductCard {
  title: string;
  tag?: string;
  description: string;
  file: string;
  path?: string;
}

const GROUPS: { label: string; cards: ProductCard[] }[] = [
  {
    label: "Investasi",
    cards: [
      { title: "Saham Indonesia", description: "Investasi di 950+ saham Indonesia dan temukan peluang di pasar lokal", file: "IndonCard.webp", path: "/produk/saham-indonesia" },
      { title: "Saham AS", description: "Bangun portofolio dengan 650+ saham dari perusahaan ternama AS", file: "StocksCard.webp", path: "/produk/pluang-us-stocks" },
      { title: "Crypto", description: "Trading 620+ aset crypto di pasar yang dinamis", file: "CryptoCard.webp", path: "/produk/pluang-crypto" },
      { title: "Emas dan Perak", description: "Jelajahi emas digital, ETF perak, dan pilihan lain untuk diversifikasi", file: "GoldSlvrCard.webp", path: "/produk/pluang-emas" },
    ],
  },
  {
    label: "Simpan & Bayar",
    cards: [
      { title: "USD Yield", description: "Dapatkan hingga 3,38% p.a. dari Saldo USD kamu", file: "yieldCard.webp", path: "/fitur/usd-yield" },
      { title: "Reward IDR", description: "Dapatkan lebih banyak dari Saldo IDR hingga 2,50% p.a.", file: "idrYieldCard.webp", path: "/fitur/idr-reward" },
      { title: "USDT Earn", description: "Optimalkan USDT kamu dengan APR hingga 2,18%", file: "usdtEarnCard.webp", path: "/fitur/usdt-earn" },
      { title: "Crypto Staking", description: "Stake aset crypto-mu dan dapatkan hingga 11,3% APR", file: "stakingCard.webp", path: "/fitur/staking" },
      { title: "QRIS Pay", tag: "Segera Hadir", description: "Bayar kebutuhan sehari-hari langsung dengan Saldo IDR", file: "qrisCard.webp" },
      { title: "Nantikan fitur lainnya", description: "Lebih banyak fitur akan hadir untuk mendukung kebutuhanmu, dari menabung hingga bertransaksi", file: "moreComeCard.webp" },
    ],
  },
];

const SLOTS = [0, 1, 2, 3, 4, 5];
const HEADER_HEIGHT = 64;

function CardContent({ card }: { card: ProductCard }) {
  return (
    <>
      <div className={styles.media}>
        <AssetImage file={card.file} width={1012} height={362} alt={card.title} />
      </div>
      <div className={styles.body}>
        <div className={styles.text}>
          <div className={styles.name}>
            {card.title}
            {card.tag && <span className={styles.tag}> · {card.tag}</span>}
          </div>
          <div className={styles.description}>{card.description}</div>
        </div>
        {card.path && (
          <span className={styles.arrow}>
            <ArrowIcon />
          </span>
        )}
      </div>
    </>
  );
}

function CardShell({ card, className, tabbable = true }: { card: ProductCard; className: string; tabbable?: boolean }) {
  if (!card.path) {
    return (
      <div className={className}>
        <CardContent card={card} />
      </div>
    );
  }
  return (
    <PageLink href={card.path} className={className} tabIndex={tabbable ? undefined : -1}>
      <CardContent card={card} />
    </PageLink>
  );
}

export function InvestBeyond() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  /** The board pins in the middle of the viewport; the cards finish swapping before it unpins. */
  const range = () => {
    const wrapper = wrapperRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!wrapper || !pin || !track || pin.offsetHeight === 0) return null;
    const pinTop = Math.max(HEADER_HEIGHT, (window.innerHeight - pin.offsetHeight) / 2);
    return { pinTop, start: wrapper.getBoundingClientRect().top + window.scrollY - pinTop, length: Math.max(1, track.offsetHeight * 0.8475) };
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const pin = pinRef.current;
      const bounds = range();
      if (!pin || !bounds) return;
      const progress = Math.min(1, Math.max(0, (window.scrollY - bounds.start) / bounds.length));
      pin.style.setProperty("--pin-top", `${bounds.pinTop}px`);
      const card = pin.querySelector<HTMLElement>("[data-card]");
      pin.style.setProperty("--progress", progress.toFixed(4));
      if (card) pin.style.setProperty("--travel", `${card.offsetHeight * 1.18}px`);
      setActive(progress >= 1 ? 1 : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const goTo = (index: number) => {
    const bounds = range();
    if (bounds) window.scrollTo({ top: bounds.start + (index === 0 ? 0 : bounds.length + 2), behavior: "smooth" });
  };

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Mulai dari investasi
        <br />
        <span>hingga kebutuhan harian.</span>
      </h2>

      <div ref={wrapperRef} className={styles.desktop}>
        <div ref={pinRef} className={styles.pin}>
          <div className={styles.layout}>
            <div className={styles.nav}>
              {GROUPS.map((group, index) => (
                <button key={group.label} type="button" className={styles.navItem} aria-current={active === index} onClick={() => goTo(index)}>
                  {group.label}
                </button>
              ))}
            </div>
            <div className={styles.grid}>
              {SLOTS.map((slot) => (
                <div key={slot} className={styles.card} data-card>
                  {GROUPS.map((group, index) => {
                    const card = group.cards[slot];
                    return (
                      <div key={group.label} className={cn(styles.layer, active === index && styles.current)} aria-hidden={active !== index}>
                        {card && <CardShell card={card} className={styles.surface} tabbable={active === index} />}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div ref={trackRef} className={styles.track} />
      </div>

      <div className={styles.mobile}>
        {GROUPS.map((group) => (
          <div key={group.label} className={styles.group}>
            <h3 className={styles.groupHead}>{group.label}</h3>
            <div className={styles.list}>
              {group.cards.map((card) => (
                <CardShell key={card.title} card={card} className={styles.mobileCard} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
