import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { RecommendedArticles } from "./recommended-articles";
import dailyDigestPageStyles from "./daily-digest-page.module.css";
import popularArticlesStyles from "./popular-articles.module.css";

const ITEMS = [
  {
    href: "/blog/resource/pengumuman-migrasi-gala",
    itemTitle: "Pengumuman Migrasi GALA menjadi GALA V2",
    image: "lhkof8u84zyn6wgi15m-Untitled-design---2023-05-12T215123-796.jpg",
  },
  {
    href: "/blog/resource/pengumuman-transfer-usdt-pluang",
    itemTitle: "Nikmati Transfer USDT Via TRX Network di Aplikasi Pluang!",
    image: "lgg3nv0sw1s7jr8joeo-Untitled-design---2023-04-14T121150-931.jpg",
  },
  {
    href: "/blog/resource/fitur-analisis-teknikal-april",
    itemTitle: "Cek Tren Harga Aset Anti Ribet dengan Dua Fitur Baru Pluang!",
    image: "lgg3e46zvadeu9ni8d-Untitled-design---2023-04-14T121150-931.jpg",
  },
];

export function DigestAside() {
  return (
    <aside className={dailyDigestPageStyles.aside}>
      <RecommendedArticles />
      <section className={popularArticlesStyles.section}>
        <h2 className={popularArticlesStyles.title}>Artikel Populer</h2>
        <div className={popularArticlesStyles.list}>
          {ITEMS.map((item, index) => (
            <PageLink key={index} className={popularArticlesStyles.item} href={item.href}>
              <div className={popularArticlesStyles.itemContent}>
                <p className={popularArticlesStyles.itemTitle}>{item.itemTitle}</p>
              </div>
              <PageImage file={item.image} width={78} height={40} alt={item.itemTitle} />
            </PageLink>
          ))}
        </div>
      </section>
    </aside>
  );
}
