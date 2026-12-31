"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useActiveStep } from "../../shared/use-active-step";
import { ImpactCard, type ImpactCardData } from "./impact-card";
import styles from "./millions-impact.module.css";

const TABS = ["Value Investor", "Trader Pro", "Anak Muda", "Perempuan", "Indonesia"];

const PANELS: { className?: string; cards: ImpactCardData[] }[] = [
  {
    className: styles.firstActive,
    cards: [
      {
        title: "Kekuatan finansial butuh portofolio beragam",
        image: "millionsIcon.webp",
        percentage: "20%",
        text: "investor Pluang kini berinvestasi di lebih dari satu kelas aset. Mereka berhasil menumbuhkan aset kelolaan (AUM) hingga 175% dalam setahun terakhir. ",
      },
      {
        title: "Investor mapan makin percaya diri",
        image: "millionsIcon1.webp",
        percentage: "2,3x",
        text: "peningkatan jumlah member Pluang Plus* dalam setahun terakhir menunjukkan investor berdaya beli tinggi semakin percaya pada investasi jangka panjang, dan AUM mereka pun tumbuh 2,7x.",
        note: "*Pluang Plus adalah investor dengan nilai investasi di atas Rp100 juta.",
      },
      {
        title: "Penggerak pasar dunia di portofolio investor Indonesia",
        image: "millionsIcon2.webp",
        percentage: "20%",
        text: "adalah imbal hasil rata-rata setahun terakhir dari NVDA, TSLA, dan MSFT, membuat ketiga saham ini menjadi favorit untuk strategi buy and hold (jangka panjang).",
      },
      {
        title: "Emas tidak pernah kehilangan pesonanya!",
        image: "millionsIcon3.webp",
        percentage: "43%",
        text: "adalah imbal hasil rata-rata setahun terakhir dari Emas, yang dipilih jutaan investor sebagai aset tepercaya untuk menumbuhkan kekayaan. ",
      },
    ],
  },
  {
    cards: [
      {
        title: "Jumlah Pro Trader naik >7x setahun terakhir, dan…",
        image: "millionsIcon4.webp",
        percentage: "10x",
        text: "nilai portofolio telah dihasilkan selama setahun terakhir oleh para Pro Trader dengan penggunaan Pro Features, seperti Leverage, Options, dan Futures.",
      },
      {
        title: "Investor Indonesia meraup lebih banyak profit ",
        image: "millionsIcon5.webp",
        percentage: "72%",
        text: "adalah imbal hasil BTC dalam 1 tahun terakhir, sementara TSLA, AAPL, dan NVDA mendominasi perdagangan Saham AS dengan rata-rata imbal hasil YoY sebesar 14%.",
      },
    ],
  },
  {
    cards: [
      {
        title: "Investor Gen Z makin banyak: Pertumbuhan 55% dalam setahun",
        image: "millionsIcon6.webp",
        percentage: "55%",
        text: "adalah pertumbuhan investor <25 tahun dalam 1 tahun terakhir, menunjukkan bahwa generasi muda semakin sadar pentingnya memulai lebih awal, didorong oleh tren di media sosial.",
      },
      {
        title: "Tren investasi: Dari FOMO ke investasi yang lebih bijak ",
        image: "millionsIcon7.webp",
        percentage: "1/8",
        text: "Investor muda yang awalnya di Crypto kini juga berinvestasi di saham global, mendiversifikasi portofolio mereka.",
      },
    ],
  },
  {
    cards: [
      {
        title: "1 dari 4 investor kini perempuan",
        image: "millionsIcon8.webp",
        percentage: "25%",
        text: "total investor adalah perempuan, dengan pertumbuhan 22% YoY.",
      },
      {
        title: "Crypto jadi pilihan 47% investor perempuan ",
        image: "millionsIcon9.webp",
        percentage: "47%",
        text: "investor perempuan dulu dominan di Emas, kini beralih ke Crypto untuk imbal hasil lebih tinggi.",
      },
    ],
  },
  {
    className: styles.lastActive,
    cards: [
      {
        title: "12 juta jejak, satu perubahan bersama",
        image: "millionsIcon10.webp",
        percentage: ">12 Juta",
        text: "pengguna telah memulai perjalanan investasi di Pluang, menciptakan dampak nyata dan peluang baru bagi pertumbuhan finansial di Indonesia.",
      },
      {
        title: "Rp300 miliar lebih cadangan devisa untuk Indonesia ",
        image: "millionsIcon11.webp",
        percentage: "Devisa Negara",
        text: "Investasi saham global di Pluang sudah menambah cadangan devisa negara lebih dari Rp300 miliar, sekaligus mendorong lahirnya inovasi kebijakan publik. ",
      },
      {
        title: "Pluang dorong inovasi kebijakan publik di Asia Tenggara ",
        image: "millionsIcon12.webp",
        percentage: "Philippine Sandbox",
        text: "Dengan keahlian dan kapabilitas finansial, Pluang berperan dalam merancang Philippine Sandbox, inisiatif perintis yang membuka akses investasi Saham AS bagi masyarakat Filipina.",
      },
      {
        title: "Membangun literasi finansial dari kelas hingga komunitas",
        image: "millionsIcon13.webp",
        percentage: "Literasi Finansial",
        text: "Pluang, melalui kunjungan sekolah dan kolaborasi dengan Meek Foundation serta KiN Space, memberdayakan pelajar dari berbagai latar belakang memulai langkah finansial sejak dini.",
      },
      {
        title: "Kepuasan & kepercayaan pengguna dengan pengalaman terbaik",
        image: "millionsIcon14.webp",
        percentage: "Aplikasi Pluang",
        text: "Meraih peringkat #1 di Android dengan rating 4.8 dan masuk 5 besar di iOS.",
      },
      {
        title: "Edukasi finansial bersama Pluang Academy",
        image: "millionsIcon15.webp",
        percentage: "Akademi Pluang",
        text: "Konten edukasi kami telah dinikmati sebanyak lebih dari 300 juta kali, memperluas akses literasi keuangan bagi masyarakat Indonesia.",
      },
    ],
  },
];

export function MillionsImpact() {
  const [active, setActive] = useActiveStep(TABS.length);
  const [flipped, setFlipped] = useState<number | null>(null);
  const panel = PANELS[active];

  return (
    <div className={styles.millonsContainer}>
      <div className={styles.heading}>Jutaan Jejak untuk</div>
      <div className={styles.tabsContainer}>
        {TABS.map((tab, index) => (
          <button
            key={tab}
            className={cn(styles.tabItem, active === index && styles.active)}
            onClick={() => {
              setActive(index);
              setFlipped(null);
            }}
            type="button"
            aria-pressed={active === index}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className={cn(styles.cardContainer, panel.className)}>
        {panel.cards.map((card, index) => (
          <ImpactCard
            key={card.title}
            card={card}
            tab={TABS[active]}
            shareId={`${active + 1}-${index + 1}`}
            smallNumber={active === TABS.length - 1}
            flipped={flipped === index}
            onFlip={() => setFlipped(flipped === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
}
