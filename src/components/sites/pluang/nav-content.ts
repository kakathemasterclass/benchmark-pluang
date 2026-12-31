export interface NavEntry {
  title: string;
  path?: string;
  description?: string;
  icon?: string;
  isNew?: boolean;
  badge?: string;
}

export interface NavGroup {
  label: string;
  variant: "plain" | "titled" | "detailed";
  rows: number;
  entries: NavEntry[];
}

export type NavItem =
  | { kind: "menu"; id: string; label: string; groups: NavGroup[] }
  | { kind: "link"; label: string; path: string };

export const NAV_ITEMS: NavItem[] = [
  {
    kind: "menu",
    id: "invest",
    label: "Produk",
    groups: [
      {
        label: "Investasi",
        variant: "plain",
        rows: 3,
        entries: [
          { title: "Saham ID", path: "/produk/saham-indonesia" },
          { title: "Saham AS", path: "/produk/pluang-us-stocks" },
          { title: "Options", path: "/produk/options-trading" },
          { title: "Crypto", path: "/produk/pluang-crypto" },
          { title: "Crypto Futures", path: "/produk/futures-kripto" },
          { title: "Emas", path: "/produk/pluang-emas" },
          { title: "Reksa Dana", path: "/produk/pluang-reksa-dana" },
          { title: "Eksplor Semua Aset", path: "/explore" },
          { title: "Komoditas", path: "/produk/komoditas" },
        ],
      },
      {
        label: "Simpan & Bayar",
        variant: "plain",
        rows: 3,
        entries: [
          { title: "Yield USD", path: "/fitur/usd-yield" },
          { title: "Staking", path: "/fitur/staking" },
          { title: "Reward IDR", path: "/fitur/idr-reward", isNew: true },
          { title: "USDT Earn", path: "/fitur/usdt-earn", isNew: true },
          { title: "QRIS Pay", badge: "Segera hadir" },
        ],
      },
    ],
  },
  {
    kind: "menu",
    id: "features",
    label: "Fitur",
    groups: [
      {
        label: "Fitur Pro",
        variant: "detailed",
        rows: 3,
        entries: [
          { title: "Fitur Pro", path: "/fitur/fitur-pro", icon: "nav-fitur-pro", description: "Jelajahi alat trading tingkat lanjut di aplikasi dan web" },
          { title: "Pluang Web Trading", path: "/fitur/pluang-web-trading", icon: "nav-pluang-web-trading", description: "Trading dengan alat bertenaga TradingView di web" },
          { title: "Leverage", path: "/fitur/leverage", icon: "nav-leverage", description: "Tingkatkan daya beli hingga 4x di Saham AS dan ETF" },
        ],
      },
      {
        label: "Fitur Utama",
        variant: "detailed",
        rows: 3,
        entries: [
          { title: "Aura AI", path: "/fitur/aura-ai", icon: "nav-aura-ai", description: "Dapatkan wawasan tren pasar dan fundamental berbasis AI" },
          { title: "24-Hour Market", path: "/fitur/24-hour-market", icon: "nav-24-hour-market", description: "Trading Saham AS di luar jam bursa reguler" },
          { title: "Agentic Trading", path: "/fitur/agentic-trading", icon: "nav-agentic-trading", description: "Hubungkan asisten AI kamu dengan akun Pluang" },
          { title: "Auto Invest", path: "/fitur/recurring", icon: "nav-recurring", description: "Tumbuhkan kekayaanmu secara rutin dan konsisten" },
          { title: "Pocket", path: "/fitur/pocket", icon: "nav-pocket", description: "Investasi di kumpulan aset pilihan dalam sekali langkah" },
        ],
      },
    ],
  },
  { kind: "link", label: "Biaya", path: "/biaya" },
  { kind: "link", label: "Keamanan", path: "/keamanan" },
  {
    kind: "menu",
    id: "learn",
    label: "Akademi",
    groups: [
      {
        label: "Insight",
        variant: "detailed",
        rows: 2,
        entries: [
          { title: "Informasi Terkini", path: "/akademi", icon: "nav-akademi", description: "Ikuti kabar finansial, insight pasar, dan tips investasi terbaru" },
          { title: "Kabar & Analisis", path: "/akademi/berita-analisis", icon: "nav-berita-analisis", description: "Baca berita pasar, analisis, dan insight investasi terbaru" },
        ],
      },
      {
        label: "Edukasi",
        variant: "detailed",
        rows: 2,
        entries: [
          { title: "Pelajari", path: "/akademi/pelajari", icon: "nav-pelajari", description: "Jadi investor andal lewat panduan dan materi yang mudah dipahami" },
          { title: "Blog", path: "/akademi/blog", icon: "nav-blog", description: "Baca tips investasi, penjelasan pasar, dan artikel edukasi" },
          { title: "Kamus", path: "/akademi/kamus", icon: "nav-kamus", description: "Pelajari istilah umum dalam investasi dan trading" },
          { title: "Berita Pasar Terkini", path: "/news-feed", icon: "nav-news-feed", description: "Ringkasan AI berita saham AS, kripto, saham Indonesia, dan komoditas sepanjang hari" },
        ],
      },
    ],
  },
  {
    kind: "menu",
    id: "more",
    label: "Lainnya",
    groups: [
      {
        label: "Alat",
        variant: "titled",
        rows: 2,
        entries: [
          { title: "Financial Tools", path: "/tools", description: "Konverter, kalkulator emas dan perak, zakat, serta simulasi nabung emas." },
          { title: "Bandingkan Aset", path: "/compare", description: "Bandingkan dua aset secara berdampingan" },
        ],
      },
      {
        label: "Jelajahi",
        variant: "titled",
        rows: 2,
        entries: [
          { title: "Promo & Referral", path: "/promo-referral/promo", description: "Temukan peluang eksklusif untuk meningkatkan investasi kamu" },
          { title: "Impact Report", path: "/reports/impact-report", description: "Temukan bagaimana setiap langkahmu bersama Pluang membawa perubahan" },
        ],
      },
      {
        label: "Bantuan",
        variant: "plain",
        rows: 4,
        entries: [
          { title: "Pusat Bantuan", path: "/help" },
          { title: "Kontak Kami", path: "/hubungi-pluang" },
          { title: "FAQ", path: "/faq" },
          { title: "Panduan Pelaporan Pajak", path: "/panduan-pelaporan-pajak" },
        ],
      },
      {
        label: "Lainnya",
        variant: "plain",
        rows: 3,
        entries: [
          { title: "Tentang Kami", path: "/tentang-pluang" },
          { title: "Karier", path: "/career" },
          { title: "Daily Digest", path: "/daily-digest" },
        ],
      },
    ],
  },
];
