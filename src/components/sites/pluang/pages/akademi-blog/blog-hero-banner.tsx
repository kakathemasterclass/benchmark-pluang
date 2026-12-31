import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import blogHeroBannerStyles from "../../shared/styles/blog-hero-banner.module.css";

const SLIDER_HOLDERS = [
  {
    href: "/akademi/berita-analisis/apakah-investasi-emas-pluang-aman",
    secondaryTagHolder: "emas",
    date: "27 Jul 2026, 2:52 PM",
    title: "Apakah Investasi Emas di Pluang Aman? Legalitas, Cara Kerja, dan Biaya Lengkap 2026",
    subtitle: "Ya, investasi emas di Pluang aman — bukan karena klaim ini yang bicara, tapi karena strukturnya bisa dicek sendiri: emasnya difasilitasi PT Pluang Emas Sejahtera yang berizin dan diawasi Bappebti, dicadangkan oleh emas fisik Antam 24 karat di brankas tersertifikasi, tercatat di bursa komoditi (ICDX), dan dijamin lembaga kliring (ICH). Artikel ini membedah semuanya satu per satu — siapa yang mengawasi, dimana emasmu disimpan, apa saja biayanya sampai ke rupiah terakhir, dan yang paling menarik: cara menarik saldo digitalmu menjadi emas batangan fisik di tanganmu.",
    image: "ms2x26p8c01y9nhcigl_Apakah-emas-di-Pluang-aman.webp",
  },
  {
    href: "/akademi/berita-analisis/emas-digital",
    secondaryTagHolder: "pluang insight",
    date: "21 Jul 2026, 6:08 PM",
    title: "Emas Digital Adalah: Cara Kerja & Investasi Aman 2026",
    subtitle: "Emas digital adalah kepemilikan emas fisik yang dicatat secara elektronik, di mana setiap gram yang kamu beli disandarkan oleh emas fisik nyata yang disimpan di vault berlisensi — bukan sekadar angka virtual di layar aplikasi. Harganya mengacu real-time ke harga emas Antam, bisa dibeli mulai dari pecahan sangat kecil (mulai Rp10.000 di Pluang), dan bisa dijual kapan saja tanpa perlu datang ke gerai fisik. Artikel ini membahas cara kerja emas digital secara detail, apa yang membedakannya dari emas fisik, dan langkah konkret memulai investasinya.",
    image: "mrujh1ulvdjlipc563q_emas-digital-adalah.webp",
  },
  {
    href: "/akademi/berita-analisis/analisis-saham-dssa",
    secondaryTagHolder: "pluang insight",
    date: "7 Jul 2026, 11:16 AM",
    title: "DSSA Saham Apa? Profil, Pemilik, Buyback & Harga 1 Lot",
    subtitle: "DSSA saham apa? Simak profil, pemilik, status buyback Rp1 triliun, dan harga 1 lot DSSA terbaru. Cek saham DSSA di Pluang.",
    image: "mr9wh6p4hmj0dvv6r1_2026-06-07_DSSA_BLOG-BANNER-ID.webp",
  },
];

const SLIDER_HOLDERS_2 = [
  {
    href: "/akademi/blog/saham-indonesia-hadir",
    secondaryTagHolder: "saham indonesia",
    date: "16 Apr 2026, 2:00 PM",
    title: "Saham Indonesia Resmi Hadir di Pluang: Kendali Penuh Investasi Kamu dalam Satu Genggaman",
    subtitle: "Pluang dengan bangga mengumumkan bahwa Saham Indonesia kini resmi hadir di aplikasi Pluang!",
    image: "mo0yezffcrcs3n2nl55_2026-04-16_PRODMKT_GTM_IDSS-PUBLIC-LAUNC.webp",
  },
  {
    href: "/akademi/blog/kenali-aura-ai-fitur-ai-pluang",
    secondaryTagHolder: "announcement",
    date: "24 Nov 2025, 1:23 PM",
    title: "Kenali ‘Aura AI’, Fitur Berbasis AI dari Pluang",
    subtitle: "Pluang hadirkan Aura AI, fitur AI pertama di platform multi aset di Indonesia. Dapatkan ringkasan analisis Saham AS dan Crypto hanya dengan hitungan detik. Baca selengkapnya di sini!",
    image: "65644b2f16ab78a48dcca1f8-micrf90qecquozr087f-Pluang_Aura_Der.webp",
  },
  {
    href: "/akademi/blog/triple-layer-security-12nov",
    secondaryTagHolder: "announcement",
    date: "12 Nov 2025, 5:44 PM",
    title: "Waspada Kejahatan Online: Lindungi Akunmu dengan Keamanan Terbaru dari Pluang",
    subtitle: "Waspada kejahatan online! Kenali cara lindungi akunmu dari scam & phishing. Pluang kini hadir dengan fitur keamanan terbaru: Liveness Check & Face Match.",
    image: "65644b2f16ab78a48dcca1f8-mhvv732y822hmhr3w7p-FaceUnlock_KV_H.webp",
  },
];

export function BlogHeroBanner() {
  return (
    <div className={cn("splideContainer", blogHeroBannerStyles.container)}>
      <Carousel options={{ perMove: 1, arrows: true, autoplay: true, type: "slide", gap: "1rem", speed: 400, pauseOnFocus: true, perPage: 1, interval: 5000, pagination: true }}>
        <CarouselSlide>
          <PageLink className={cn(linkStyles.link, blogHeroBannerStyles.sliderHolder)} href="/akademi/berita-analisis/pluang-cnbc-indonesia-awards-2026" target="_self">
            <div className={blogHeroBannerStyles.contentHolder}>
              <div className={blogHeroBannerStyles.metaHolder}>
                <div className={blogHeroBannerStyles.tagHolder} style={{ borderColor: "#463CFF", backgroundColor: "#463CFF" }}>News</div>
                <div className={blogHeroBannerStyles.date}>7 Dec 2026, 10:34 AM</div>
              </div>
              <div className={blogHeroBannerStyles.title}>Pluang Raih Top Indonesian Stock App 2026, Perkuat Akses Saham Indonesia Berbasis AI</div>
              <div className={blogHeroBannerStyles.subtitle}>Sejak April 2026, Pluang menghadirkan lebih dari 950 Saham Indonesia melalui satu aplikasi. Pengguna dapat mengakses saham domestik, meninjau informasi pasar, dan memanfaatkan fitur analisis dengan bantuan AI untuk membantu mengevaluasi strategi sebelum bertransaksi. Layanan Saham Indonesia ini mengantarkan Pluang meraih penghargaan Top Indonesian Stock App dalam CNBC Indonesia Awards 2026: Best Fintech.</div>
            </div>
            <PageImage className={blogHeroBannerStyles.bannerImage} file="mxcpupco5ndplmmpa55_pluang-cnbc-indonesia-awards-2026.webp" width={484} height={254} alt="Banner" fit="none" />
          </PageLink>
        </CarouselSlide>
        {SLIDER_HOLDERS.map((item, index) => (
          <CarouselSlide key={index}>
            <PageLink className={cn(linkStyles.link, blogHeroBannerStyles.sliderHolder)} href={item.href} target="_self">
              <div className={blogHeroBannerStyles.contentHolder}>
                <div className={blogHeroBannerStyles.metaHolder}>
                  <div className={blogHeroBannerStyles.tagHolder} style={{ borderColor: "#463CFF", backgroundColor: "#463CFF" }}>News</div>
                  <div className={blogHeroBannerStyles.secondaryTagHolder}>{item.secondaryTagHolder}</div>
                  <div className={blogHeroBannerStyles.date}>{item.date}</div>
                </div>
                <div className={blogHeroBannerStyles.title}>{item.title}</div>
                <div className={blogHeroBannerStyles.subtitle}>{item.subtitle}</div>
              </div>
              <PageImage className={blogHeroBannerStyles.bannerImage} file={item.image} width={484} height={254} alt="Banner" fit="none" />
            </PageLink>
          </CarouselSlide>
        ))}
        {SLIDER_HOLDERS_2.map((item, index) => (
          <CarouselSlide key={index}>
            <PageLink className={cn(linkStyles.link, blogHeroBannerStyles.sliderHolder)} href={item.href} target="_self">
              <div className={blogHeroBannerStyles.contentHolder}>
                <div className={blogHeroBannerStyles.metaHolder}>
                  <div className={blogHeroBannerStyles.secondaryTagHolder}>{item.secondaryTagHolder}</div>
                  <div className={blogHeroBannerStyles.date}>{item.date}</div>
                </div>
                <div className={blogHeroBannerStyles.title}>{item.title}</div>
                <div className={blogHeroBannerStyles.subtitle}>{item.subtitle}</div>
              </div>
              <PageImage className={blogHeroBannerStyles.bannerImage} file={item.image} width={484} height={254} alt="Banner" fit="none" />
            </PageLink>
          </CarouselSlide>
        ))}
        <CarouselSlide>
          <PageLink className={cn(linkStyles.link, blogHeroBannerStyles.sliderHolder)} href="/akademi/blog/pluang-resmi-jadi-anggota-CFX" target="_self">
            <div className={blogHeroBannerStyles.contentHolder}>
              <div className={blogHeroBannerStyles.metaHolder}>
                <div className={blogHeroBannerStyles.date}>13 Aug 2024, 10:28 AM</div>
              </div>
              <div className={blogHeroBannerStyles.title}>Pluang Resmi Jadi Salah Satu Exchanger Kripto Pertama di Indonesia dengan Lisensi Penuh CFX</div>
              <div className={blogHeroBannerStyles.subtitle}>{"Dalam foto (dari kiri ke kanan) Stella Lukman (Chief Operating Officer Pluang), Pak Tirta Karma Senjaya, S.Si, M.S.E (Kepala Biro Pembinaan & Pengembangan Perdagangan Berjangka Komoditi BAPPEBTI), Gusti Kahari (Director of External Affairs Pluang)"}</div>
            </div>
            <PageImage className={blogHeroBannerStyles.bannerImage} file="lzrv3157yzvjqyw1a4i-Pluang-Resmi-Jadi-Anggota-CFX_2.webp" width={484} height={254} alt="Banner" fit="none" />
          </PageLink>
        </CarouselSlide>
      </Carousel>
    </div>
  );
}
