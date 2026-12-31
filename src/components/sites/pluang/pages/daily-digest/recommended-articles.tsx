"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import { Control2Icon, ControlIcon } from "./icons";
import chipStyles from "./chip.module.css";
import styles from "./recommended-articles.module.css";

const ARTICLES = [
  {
    href: "/akademi/blog/screeners-19dec",
    label: "announcement",
    title: "Temukan Aset yang Tepat dengan Lebih Cepat Pakai Screeners!",
    image: "668e3d9d6a58bd054f710f7d-mjawj1v1enozr27fgif-SCREENERS_Blog.webp",
  },
  {
    href: "/akademi/blog/selat-hormuz-jalur-paling-berbahaya-di-dunia",
    label: "pluang insight",
    title: "Selat Hormuz: Jalur Paling Berbahaya di Dunia",
    image: "mmlkv2o8shtnekhhsys_selat-hormuz.webp",
  },
  {
    href: "/akademi/blog/minyak-vs-emas-mana-lebih-baik-saat-krisis",
    label: "pluang insight",
    title: "Minyak vs Emas: Mana yang Lebih Baik sebagai Lindung Nilai Saat Krisis?",
    image: "mmlmzai39dkwjw7uhcn_Beda-emas-offshore-dan-onshore.webp",
  },
];

export function RecommendedArticles() {
  const [active, setActive] = useActiveStep(ARTICLES.length);
  const article = ARTICLES[active];
  const move = (step: number) => setActive((active + step + ARTICLES.length) % ARTICLES.length);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Artikel Rekomendasi</h2>
        <div className={styles.controls}>
          <button className={styles.control} type="button" aria-label="Artikel sebelumnya" onClick={() => move(-1)}><ControlIcon style={{ display: "block" }} /></button>
          <button className={styles.control} type="button" aria-label="Artikel berikutnya" onClick={() => move(1)}><Control2Icon style={{ display: "block" }} /></button>
        </div>
      </div>
      <div className={styles.body}>
        <PageLink className={styles.card} href={article.href}>
          <div className={styles.cardMedia}>
            <span className={cn(chipStyles.chip, chipStyles.chipLabel, styles.cardChip)}>{article.label}</span>
            <PageImage key={article.image} className={styles.articleImage} file={article.image} width={315} height={165} alt={article.title} />
          </div>
          <p className={styles.cardTitle}>{article.title}</p>
        </PageLink>
        <div className={styles.indicator}>
          {ARTICLES.map((item, index) => (
            <span key={item.href} className={cn(styles.dot, index === active && styles.dotActive)} />
          ))}
        </div>
      </div>
    </section>
  );
}
