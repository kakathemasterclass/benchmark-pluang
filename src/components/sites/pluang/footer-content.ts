export interface FooterLink {
  label: string;
  /** Omitted for entries the source shows without a link. */
  path?: string;
}

/** Mobile shows two columns: the first four groups on the left, the rest on the right. */
export const FOOTER_MENU: { title: string; links: FooterLink[] }[] = [
  {
    title: "Investasi",
    links: [
      { label: "Saham ID", path: "/explore/indo-market/stocks" },
      { label: "Saham AS", path: "/explore/us-market/stocks" },
      { label: "Options", path: "/produk/options-trading" },
      { label: "Crypto", path: "/explore/crypto/spot" },
      { label: "Crypto Futures", path: "/explore/crypto/futures" },
      { label: "Emas", path: "/explore/metals-plus/gold" },
      { label: "Reksa Dana", path: "/explore/indo-market/funds" },
      { label: "Komoditas", path: "/produk/komoditas" },
    ],
  },
  {
    title: "Simpan & Bayar",
    links: [
      { label: "USD Yield", path: "/fitur/usd-yield" },
      { label: "Staking", path: "/fitur/staking" },
      { label: "Reward IDR", path: "/fitur/idr-reward" },
      { label: "USDT Earn", path: "/fitur/usdt-earn" },
      { label: "QRIS Pay" },
    ],
  },
  {
    title: "Fitur",
    links: [
      { label: "Pro Features", path: "/fitur/fitur-pro" },
      { label: "Pluang Web Trading", path: "/fitur/pluang-web-trading" },
      { label: "Leverage", path: "/fitur/leverage" },
      { label: "Aura AI", path: "/fitur/aura-ai" },
      { label: "24-Hour Market", path: "/fitur/24-hour-market" },
      { label: "Auto Invest", path: "/fitur/recurring" },
      { label: "Pocket", path: "/fitur/pocket" },
      { label: "Pluang Cuan", path: "/produk/pluang-crypto/pluang-cuan" },
      { label: "Agentic Trading", path: "/fitur/agentic-trading" },
    ],
  },
  {
    title: "Biaya",
    links: [
      { label: "Saham AS", path: "/biaya/us-stocks" },
      { label: "Options", path: "/biaya/options" },
      { label: "Crypto", path: "/biaya/crypto" },
      { label: "Crypto Futures", path: "/biaya/crypto-futures" },
      { label: "Saham ID", path: "/biaya/id-stocks" },
      { label: "Reksa Dana", path: "/biaya/mutual-funds" },
      { label: "Emas", path: "/biaya/gold" },
      { label: "Biaya Lainnya", path: "/biaya/biaya-lainnya" },
    ],
  },
  {
    title: "Akademi",
    links: [
      { label: "Blog", path: "/akademi/blog" },
      { label: "Kabar", path: "/akademi/berita-analisis" },
      { label: "Pelajari", path: "/akademi/pelajari" },
      { label: "Kamus", path: "/akademi/kamus" },
      { label: "Umpan Berita", path: "/news-feed" },
    ],
  },
  {
    title: "Alat",
    links: [
      { label: "Semua Alat", path: "/tools" },
      { label: "Konversi Mata Uang", path: "/tools/currency-converter" },
      { label: "Konverter Crypto", path: "/tools/crypto-converter" },
      { label: "Kalkulator Emas", path: "/tools/kalkulator-emas" },
      { label: "Kalkulator Perak", path: "/tools/kalkulator-perak" },
      { label: "Kalkulator Zakat Emas", path: "/tools/kalkulator-zakat-emas" },
      { label: "Simulasi Nabung Emas", path: "/tools/simulasi-nabung-emas" },
    ],
  },
  {
    title: "Bantuan",
    links: [
      { label: "Pusat Bantuan", path: "/help" },
      { label: "FAQ Pluang", path: "/faq" },
      { label: "FAQ Pluang Plus", path: "/pluang-plus/faq" },
      { label: "Kontak", path: "/hubungi-pluang" },
    ],
  },
  {
    title: "Lainnya",
    links: [
      { label: "Tentang Kami", path: "/tentang-pluang" },
      { label: "Karier", path: "/career" },
      { label: "Promo & Referral", path: "/promo-referral/promo" },
      { label: "Impact Report", path: "/reports/impact-report" },
      { label: "Bandingkan Aset", path: "/compare" },
      { label: "Pluang Press Kit", path: "https://bit.ly/pluangpresskit" },
    ],
  },
];

export const HOME_SEO = [
  { text: "Pluang adalah super app trading dan investasi multi aset dalam satu platform. Tersedia di iOS, Android, dan web trading (desktop), Anda bisa trading saham Indonesia (IDX/IHSG), saham AS & global, crypto, crypto futures, US stock options, reksa dana, emas & perak dengan grafik real-time TradingView." },
  { text: "Anda bisa belajar trading, menyelesaikan KYC digital, top up saldo, dan download Pluang di iOS, Android, maupun web. Coba dulu lewat akun demo, konversi saldo USD untuk beli saham AS, lalu mulai day trading atau investasi jangka panjang sesuai gaya Anda." },
  { text: "Pluang aman dan tepercaya, berizin OJK & Bappebti. Nikmati fitur pro seperti grafik canggih dan eksekusi order cepat untuk trading maupun investasi jangka panjang, semua dalam satu aplikasi multi aset yang lengkap dan andal di Indonesia." },
];

export const COMPANY_DESCRIPTION =
  "Pluang adalah aplikasi finansial yang dikelola dan dikembangkan oleh PT Bumi Santosa Cemerlang, dengan misi membuka akses lebih luas terhadap beragam kelas aset melalui produk investasi mikro secara mudah, aman, dan terjangkau bagi masyarakat Indonesia.";

export const LICENCE_NOTES = [
  "Saham AS, ETF, dan Options difasilitasi oleh PT PG Berjangka sebagai Perantara Pedagang Derivatif Keuangan yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK) untuk produk derivatif keuangan dengan aset dasar berupa Efek. Transaksi dicatat pada Jakarta Futures Exchange (JFX) dan Kliring Berjangka Indonesia (KBI).",
  "Saham Indonesia (oleh PT Sarana Santosa Sejati sebagai Mitra Pemasaran Perantara Pedagang Efek Level II yang bekerja sama dengan PT Pluang Maju Sekuritas sebagai Perusahaan Efek) berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK).",
  "Aset Crypto dan Derivatif Aset Keuangan Digital (Crypto Futures) difasilitasi oleh PT Bumi Santosa Cemerlang sebagai Pedagang Aset Keuangan Digital yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK). Transaksi dicatat oleh Central Finansial X (CFX) dan dijamin oleh Kliring Komoditi Indonesia (KKI).",
  "Reksa Dana difasilitasi oleh PT Sarana Santosa Sejati sebagai Agen Penjual Efek Reksa Dana (APERD) yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK).",
  "Emas difasilitasi oleh PT Pluang Emas Sejahtera sebagai Pedagang Emas Fisik Digital, yang berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti). Emas disimpan oleh PT ICDX Logistik Berikat (ILB) yang bekerja sama dengan PT Brinks Solutions Indonesia (Brink's), dicatat di Bursa Komoditi dan Derivatif Indonesia (ICDX), dan dijamin oleh Indonesia Clearing House (ICH).",
  "Commodity Trading (oleh PT PG Berjangka sebagai Pialang Berjangka) berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti). Seluruh transaksi dicatat oleh Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).",
];

export const RISK_NOTES = [
  "Semua investasi mengandung risiko dan kemungkinan kerugian nilai investasi. Kinerja pada masa lalu tidak mencerminkan kinerja di masa depan. Kinerja historikal, expected return, dan proyeksi probabilitas disediakan untuk tujuan informasi dan ilustrasi.",
  "Segala keputusan investasi merupakan tanggung jawab pribadi masing-masing pengguna, yang diambil atas dasar pertimbangan sendiri tanpa adanya tekanan maupun urgensi tertentu, serta dengan memperhatikan kesesuaian profil risiko dan kemampuan finansial yang dimiliki, tanpa melibatkan dana di luar batas kemampuan.",
];

export const TRADING_RULES = [
  { prefix: "Peraturan dan Ketentuan Perdagangan", label: "Emas", path: "/tnc/pes-gold-trading-rules" },
  { prefix: "Peraturan dan Ketentuan Perdagangan", label: "Aset Crypto dan Crypto Futures", path: "/tnc/crypto-currency-trading-rules" },
  { prefix: "Peraturan dan Ketentuan Transaksi", label: "Penyaluran Amanat Luar Negeri Produk Saham Tunggal Asing (PALN)", path: "/tnc/us-stock-paln-terms" },
  { prefix: "Peraturan dan Ketentuan Transaksi", label: "Reksa Dana", path: "/tnc/mutualfund-terms" },
  { prefix: "Peraturan dan Ketentuan Transaksi", label: "Komoditas", path: "/tnc/commodities-trading-rules" },
];
