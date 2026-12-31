import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { CategoryAccordion } from "./category-accordion";
import adpNewsListingStyles from "./adp-news-listing.module.css";
import breadcrumbsBiayaStyles from "../../shared/styles/breadcrumbs-biaya.module.css";
import newsListingPageStyles from "./news-listing-page.module.css";

const CHIPS = [
  { href: "/news-feed/us-stocks", span: "Saham AS" },
  { href: "/news-feed/crypto", span: "Crypto" },
  { href: "/news-feed/indonesian-stocks", span: "Saham Indonesia" },
  { href: "/news-feed/commodities", span: "Komoditas" },
];

const DETAIL_LINKS = [
  {
    href: "/news-feed/harga-saham-sofi-di-tengah-risiko-pinjaman",
    title: "SoFi memperkirakan EPS disesuaikan naik hampir 48% pada 2027, tetapi penulis menunggu harga saham lebih rendah sebelum membeli.",
    description: "SoFi melaporkan pendapatan bersih disesuaikan kuartal ketiga naik 44% menjadi rekor US$1,4 miliar, jumlah anggota naik 35% menjadi 17,1 juta, dan jumlah produk naik 44% menjadi 26,7 juta. Perusahaan memperkirakan EPS disesuaikan sebesar US$0,61 tahun...",
    technical: "Ulasan Analis",
    time: "26 menit lalu",
    time2: "The Motley Fool",
    image: "4712db40eb44f927d86381d5f8898f5f5c3c08b2d1e69e3f40280d550508.webp",
  },
  {
    href: "/news-feed/investigasi-kewajaran-penjualan-saham-smhi",
    title: "Firma hukum menyelidiki kewajaran rencana penjualan SEACOR Marine ke Britoil senilai $9,50 per saham.",
    description: "Wohl & Fruchter LLP menyatakan sedang menyelidiki kewajaran rencana penjualan SEACOR Marine Holdings kepada Britoil Offshore Services dengan pembayaran tunai $9,50 per saham. Firma itu mengutip target harga dua analis—$11,00 dari Liam Burke dari B. R...",
    technical: "Berita Pasar",
    time: "27 menit lalu",
    time2: "GlobeNewsWire",
    image: "eed6f1e10ab5594345df13475241f94e34c0824768618e35f1f3e50b02e5.webp",
  },
];

const DETAIL_LINKS_2 = [
  {
    href: "/news-feed/peretasan-bittensor-ungkap-patch-keamanan-terlewat-usai-pencurian-37-juta",
    title: "Peretasan Bittensor menguras sekitar 230.000 TAO melalui fitur dompet yang memakai perangkat lunak pemeriksa bukti rentan.",
    description: "Sekitar 230.000 TAO terkuras dari sejumlah akun Bittensor pada 30 Desember setelah penyerang diduga memakai bukti kepemilikan palsu melalui fitur migrasi dompet yang diluncurkan pada 10 Desember. Analis Vadim mengatakan salinan perangkat lunak pemeri...",
    technical: "Berita Pasar",
    time: "35 menit lalu",
    time2: "Crypto news",
    color: "#FF504B",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "f43cdd78a185288ae2b2b26e67388cb050a910a3060bb75ebeedb04d6255.webp",
  },
  {
    href: "/news-feed/testnet-xrp-ledger-cetak-rekor-kecepatan-14185-tps",
    title: "Testnet XRP Ledger mencatat 14.185 transaksi per detik dalam uji terkontrol, jauh di atas kapasitas mainnet yang disebut 1.500 TPS.",
    description: "Testnet XRP Ledger mencatat puncak 14.185 transaksi per detik dalam uji tekanan terkontrol. Data telemetri dari para pengembang menyebut tidak ada gangguan saat ledger ditutup. Pengujian berlangsung di luar mainnet; artikel menyebut kapasitas normal ...",
    technical: "Fundamental Protokol",
    time: "37 menit lalu",
    time2: "Crypto Economy",
    color: "#1FC62A",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "b107c1b993f103f9f86967925d2caad9b6f3f1ff6a4d79bbfe945a7bf3e8.webp",
  },
  {
    href: "/news-feed/pengadilan-setujui-rencana-restrukturisasi-getty-images",
    title: "Pengadilan menyetujui rencana restrukturisasi Getty Images; perusahaan diperkirakan keluar dari Chapter 11 awal Januari 2027.",
    description: "Getty Images menyatakan bahwa Pengadilan Kepailitan AS di Delaware menyetujui rencana reorganisasi prapaketnya pada 31 Desember 2026. Berdasarkan rencana tersebut, investasi ekuitas baru hingga US$533 juta dari Getty Family dan Koch Equity Developmen...",
    technical: "Berita Pasar",
    time: "38 menit lalu",
    time2: "GlobeNewsWire",
    color: "#1FC62A",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "bffe74560d03bf070f33ea5d311811b271ce0b9cc6af1292bfab6302175b.webp",
  },
  {
    href: "/news-feed/cellectar-biosciences-perluas-portofolio-paten-global",
    title: "Cellectar memperluas perlindungan paten global untuk platform penghantaran obat, konjugat kanker, dan dosis iopofosine.",
    description: "Cellectar Biosciences menyatakan telah memperoleh paten di sejumlah yurisdiksi untuk analog eter fosfolipid yang menargetkan penghantaran obat ke kanker, konjugat fosfolipid-flavagline, serta metode pemberian iopofosine I 131 secara bertahap. Paten t...",
    technical: "Berita Pasar",
    time: "42 menit lalu",
    time2: "GlobeNewsWire",
    color: "#1FC62A",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "1c070e25a0f94f67094d668c871122539a871c9774e22774a67a86bd5b5d.webp",
  },
  {
    href: "/news-feed/gugatan-investor-corteva-batas-waktu-persediaan-brazil-kerugian",
    title: "Investor Corteva punya waktu hingga 22 Februari 2027 untuk mengajukan diri sebagai pemimpin gugatan class action sekuritas.",
    description: "Robbins Geller Rudman & Dowd menyatakan investor yang membeli atau memperoleh sekuritas Corteva pada 3 Februari hingga 11 November 2026 dapat mengajukan diri sebagai pemimpin gugatan class action terhadap Corteva dan sejumlah eksekutif saat ini maupu...",
    technical: "Berita Pasar",
    time: "42 menit lalu",
    time2: "GlobeNewsWire",
    color: "#FF504B",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "d29679498270f7865057e9eac9b95075ee0c51fc0380ca2e9dc04906c4ea.webp",
  },
  {
    href: "/news-feed/futures-wall-street-melemah-investor-tutup-desember-dengan-waspada",
    title: "Kontrak berjangka Wall Street melemah menjelang sesi terakhir 2026 di tengah kenaikan harga energi dan biaya pinjaman yang tinggi.",
    description: "Kontrak berjangka saham AS melemah menjelang sesi perdagangan terakhir 2026. Kontrak Dow Jones dan S&P 500 turun 0,5%, sedangkan Nasdaq-100 turun 0,6%. S&P 500 telah turun selama tiga sesi berturut-turut, tetapi masih naik sekitar 7% sepanjang 2026; ...",
    technical: "Berita Pasar",
    time: "45 menit lalu",
    time2: "Proactive Investors",
    color: "#FF504B",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "42d59cdf2e3128ada1e3ee22fb88e83b6270bb9ba290972fa15353ffdc4a.webp",
  },
  {
    href: "/news-feed/dompet-anonim-kirim-1015-bitcoin-ke-binance",
    title: "Dompet tak dikenal mengirim 1.015 BTC senilai sekitar US$51,6 juta ke Binance pada 31 Desember.",
    description: "Dompet tak dikenal mengirim 1.015 Bitcoin (BTC) senilai US$51.635.613 ke bursa kripto Binance pada 31 Desember. Dompet pengirim tersebut diidentifikasi sebagai tidak dikenal.",
    technical: "Berita Pasar",
    time: "50 menit lalu",
    time2: "Tokenpost",
    color: "rgb(255, 80, 75)",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "0df41d7f335d5a16e2bca62a083a84b103b3d513de4a3928e713ea9a0d76.webp",
  },
  {
    href: "/news-feed/saham-archer-aviation-murah-atau-berisiko-di-tengah-kerugian",
    title: "Akuisisi Boeing memperluas bisnis kedirgantaraan Archer, tetapi kerugian dan arus kas keluar masih menjadi perhatian.",
    description: "Jeff Siegel mengatakan akuisisi Archer atas Wisk, Insitu, dan SkyGrid dari Boeing pada Desember memperluas bisnisnya di luar taksi udara listrik. Insitu secara historis menghasilkan pendapatan tahunan lebih dari US$200 juta dan mengumumkan kontrak mu...",
    technical: "Berita Pasar",
    time: "50 menit lalu",
    time2: "The Motley Fool",
    color: "rgb(255, 80, 75)",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "d4c7d142ab7eb1bcb5650201d54c04658e5071c1e51de1c2a9d871c067be.webp",
  },
  {
    href: "/news-feed/prediksi-harga-ethereum-pembaruan-aman-kuantum-dan-sinyal-rsi",
    title: "Ethereum naik hampir 5% sepekan saat badan AS mendesak percepatan peningkatan kriptografi tahan kuantum.",
    description: "Ethereum naik hampir 5% dalam sepekan dan mencatat kenaikan selama empat pekan berturut-turut setelah badan keamanan AS mendesak perusahaan mempercepat migrasi ke kriptografi pascakuantum, dengan alasan kemajuan terbaru di laboratorium AI terdepan. E...",
    technical: "Sinyal Teknikal",
    time: "51 menit lalu",
    time2: "FXEmpire",
    color: "rgb(31, 198, 42)",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "c7c382964c56359936625fb8cd68b1c5a81201c8997b4699206cd09c3e31.webp",
  },
  {
    href: "/news-feed/belanja-kripto-bank-belum-tentu-dorong-permintaan-bitcoin",
    title: "Belanja bank untuk aset digital belum tentu mendorong pembelian Bitcoin; biaya pinjaman yang naik dapat menekan prospeknya pada Q1 2027.",
    description: "CEO Global Settlement Network Ryan Kirkley mengatakan bank dapat berinvestasi dalam infrastruktur blockchain tanpa membeli Bitcoin untuk neraca mereka. Ia menyebut tokenisasi surat berharga pemerintah sebagai cara bagi bank memenuhi panggilan margin ...",
    technical: "Berita Pasar",
    time: "53 menit lalu",
    time2: "Tokenpost",
    color: "rgb(255, 80, 75)",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "eddf48a41fefd50ab35523a0ecedc887357c37e4f0275762ead7dcce7471.webp",
  },
  {
    href: "/news-feed/ton-strategy-mulai-rencana-pembelian-kembali-saham",
    title: "TON Strategy luncurkan program pembelian kembali saham dengan plafon lama US$250 juta.",
    description: "TON Strategy meluncurkan program pembelian kembali saham menggunakan plafon otorisasi US$250 juta yang sudah ada, dengan pelaksanaan oleh Cantor Fitzgerald berdasarkan SEC Rule 10b5-1. Program ini memakai otorisasi yang disetujui dewan pada 3 Septemb...",
    technical: "Berita Pasar",
    time: "53 menit lalu",
    time2: "Tokenpost",
    color: "rgb(31, 198, 42)",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "f26ec83def6ad5bcca1538d39fc77fcdd58bbafd904b788b1aae2c396c01.webp",
  },
  {
    href: "/news-feed/solana-naik-5-6-persen-saat-dana-spot-as-mencatat-arus-masuk",
    title: "Solana naik 5,6% dari harga pembukaan 24 Desember hingga pengamatan pada 31 Desember, seiring masuknya dana ke ETF spot AS.",
    description: "SOL naik 5,6%, dari $59,15 saat pembukaan 24 Desember menjadi $62,49 pada pengamatan 31 Desember, setelah sempat turun di bawah $60 selama periode tersebut. ETF Solana spot AS mencatat arus masuk bersih sebesar $9,5 juta dalam empat sesi perdagangan ...",
    technical: "Berita Pasar",
    time: "54 menit lalu",
    time2: "Tokenpost",
    color: "rgb(31, 198, 42)",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "f7e823b0a438d548c4c9742f4698cc513cc1edd550d793714a9be7598fd0.webp",
  },
  {
    href: "/news-feed/kazakhstan-alokasikan-hasil-penambangan-bitcoin-ke-cadangan-nasional",
    title: "Proyek penambangan Bitcoin Kazakhstan mengalokasikan 10% hasil bulanan penambang ke cadangan nasional setelah biaya listrik.",
    description: "Proyek strategis penambangan Bitcoin Kazakhstan mengalokasikan 10% hasil bulanan penambang yang berpartisipasi ke cadangan nasional setelah biaya listrik dipotong. Penambang yang berpartisipasi menerima listrik dengan tarif yang diatur.",
    technical: "Berita Pasar",
    time: "55 menit lalu",
    time2: "Tokenpost",
    color: "rgb(31, 198, 42)",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "bb7bb3dd359b4e2d0f062736fdd04c3faf170b4177022f46f9dfc23118e6.webp",
  },
  {
    href: "/news-feed/logam-mulia-menguat-tembaga-melonjak-akibat-tarif-as",
    title: "Emas dan perak menguat pada awal perdagangan AS; perak naik 4,17% di tengah kekhawatiran geopolitik dan reli tembaga.",
    description: "Harga spot emas naik 0,84% menjadi US$3.554,80 per ons dan perak menguat 4,17% menjadi US$42,050 pada awal perdagangan AS, Kamis. Artikel menyebut kekhawatiran baru atas kemungkinan eskalasi militer di Timur Tengah serta reli tajam tembaga setelah AS...",
    technical: "Berita Pasar",
    time: "57 menit lalu",
    time2: "Kitco",
    color: "rgb(31, 198, 42)",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "7e615009561818e7baffe4a390033dc80c78429305cfa8ea142f24db194b.webp",
  },
  {
    href: "/news-feed/prediksi-harga-bitcoin-40-ribu-dolar-kuartal-pertama-2027",
    title: "Bitcoin bisa kembali ke US$40.000 pada kuartal I 2027 jika biaya pinjaman naik, kata CEO kripto.",
    description: "CEO Global Settlement Network Ryan Kirkley mengatakan Bitcoin bisa kembali ke US$40.000 pada kuartal I 2027 jika biaya pinjaman terus naik. Ia menilai bank dapat berinvestasi dalam bisnis aset digital tanpa membeli Bitcoin, dan ingin melihat arus mas...",
    technical: "Ulasan Analis",
    time: "58 menit lalu",
    time2: "Crypto news",
    color: "rgb(255, 80, 75)",
    signal: "Bearish",
    image: "bearish.svg",
    image2: "2db9bb35edabb79887e9f8edce3a128846ad9718e2370afb4112627623f3.webp",
  },
  {
    href: "/news-feed/harga-solana-naik-5-6-menguji-terobosan-65",
    title: "Solana pulih ke US$62,49 saat dana ETF kembali masuk; area US$63–65 disebut sebagai resistance berikutnya.",
    description: "Solana naik dari level terendah sekitar US$58 pada 28 Desember ke puncak intraday US$62,79 pada 31 Desember. ETF spot Solana di AS mencatat arus masuk US$9,5 juta selama empat sesi perdagangan terakhir yang telah selesai. Analis menyebut area US$63 s...",
    technical: "Sinyal Teknikal",
    time: "58 menit lalu",
    time2: "Crypto news",
    color: "rgb(31, 198, 42)",
    signal: "Bullish",
    image: "bullish.svg",
    image2: "8272965094a4feb4ebf8ea4bae3c81fdf7055e40b06aae829b31d2988cdb.webp",
  },
];

export function NewsListingPage2() {
  return (
    <div className={newsListingPageStyles.newsList}>
      <div className={cn(breadcrumbsBiayaStyles.breadcrumbContainer, breadcrumbsBiayaStyles.hidePadding)}>
        <span>
          <PageLink href="/">Home</PageLink>
          <span className={breadcrumbsBiayaStyles.separator}>/</span>
        </span>
        <span>
          <span className={breadcrumbsBiayaStyles.currentPage}>Umpan Berita</span>
        </span>
      </div>
      <div className={newsListingPageStyles.pageIntro}>
        <h1 className={newsListingPageStyles.pageHeading}>{"Berita Pasar Hari Ini: Saham, Crypto & Emas"}</h1>
        <p className={newsListingPageStyles.pageDescription}>Berita pasar hari ini dengan ringkasan AI dari Pluang: saham Amerika, IHSG, crypto, bitcoin, dan emas dunia dalam satu feed. Diperbarui setiap hari.</p>
      </div>
      <div className={newsListingPageStyles.newsListRow}>
        <div className={newsListingPageStyles.newsListMain}>
          <div className={newsListingPageStyles.categorySection}>
            <div className={newsListingPageStyles.filtersToolbar}>
              {CHIPS.map((item, index) => (
                <PageLink key={index} className={newsListingPageStyles.chip} href={item.href} target="_self"><span>{item.span}</span></PageLink>
              ))}
            </div>
          </div>
          <div className={adpNewsListingStyles.listContainer}>
            <PageLink className={adpNewsListingStyles.detailLink} href="/news-feed/megaeth-akuisisi-tim-zoku-trading-untuk-kembangkan-defi" target="_self">
              <span>
                <div className={adpNewsListingStyles.newsContainer}>
                  <div className={adpNewsListingStyles.listItem}>
                    <h2 className={adpNewsListingStyles.title}>MegaETH mengakuisisi tim Zoku Trading dan berencana menjajaki aplikasi perdagangan onchain baru pada 2027.</h2>
                    <p className={adpNewsListingStyles.description}>MegaETH mengakuisisi tim di balik Zoku Trading, yang mengembangkan infrastruktur perdagangan untuk aplikasi konsumen dalam ekosistemnya. Para pendirinya, yang dikenal sebagai @0xPressOut dan @_inthearena, berpengalaman di perdagangan frekuensi tinggi...</p>
                    <div className={adpNewsListingStyles.tags}>
                      <div className={adpNewsListingStyles.technical}>Fundamental Protokol</div>
                      <div className={adpNewsListingStyles.time}>19 menit lalu</div>
                      <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                      <div className={adpNewsListingStyles.time}>Crypto news</div>
                      <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                      <div className={adpNewsListingStyles.signalContainer}>
                        <div className={adpNewsListingStyles.signal} style={{ color: "#7E8288" }}>Netral</div>
                      </div>
                    </div>
                  </div>
                  <div className={adpNewsListingStyles.newsImage}>
                    <PageImage file="6cf458b861ffee66d1587e16e89dd3cb9fd46b6b45afbbd4f3e5c5953bda.webp" width={180} height={90} alt="MegaETH mengakuisisi tim Zoku Trading dan berencana menjajaki aplikasi perdagangan onchain baru pada 2027." />
                  </div>
                </div>
              </span>
            </PageLink>
            {DETAIL_LINKS.map((item, index) => (
              <PageLink key={index} className={adpNewsListingStyles.detailLink} href={item.href} target="_self">
                <span>
                  <div className={adpNewsListingStyles.newsContainer}>
                    <div className={adpNewsListingStyles.listItem}>
                      <h2 className={adpNewsListingStyles.title}>{item.title}</h2>
                      <p className={adpNewsListingStyles.description}>{item.description}</p>
                      <div className={adpNewsListingStyles.tags}>
                        <div className={adpNewsListingStyles.technical}>{item.technical}</div>
                        <div className={adpNewsListingStyles.time}>{item.time}</div>
                        <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                        <div className={adpNewsListingStyles.time}>{item.time2}</div>
                        <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                        <div className={adpNewsListingStyles.signalContainer}>
                          <div className={adpNewsListingStyles.signal} style={{ color: "#FF504B" }}>Bearish</div>
                          <PageImage file="bearish.svg" width={12} height={12} alt="news icon" />
                        </div>
                      </div>
                    </div>
                    <div className={adpNewsListingStyles.newsImage}>
                      <PageImage file={item.image} width={180} height={90} alt={item.title} />
                    </div>
                  </div>
                </span>
              </PageLink>
            ))}
            <PageLink className={adpNewsListingStyles.detailLink} href="/news-feed/prospek-pasar-2027-target-sp-500-dan-risiko-kejatuhan" target="_self">
              <span>
                <div className={adpNewsListingStyles.newsContainer}>
                  <div className={adpNewsListingStyles.listItem}>
                    <h2 className={adpNewsListingStyles.title}>{"Target S&P 500 untuk 2027 dari analis berkisar 6.100–9.000, dengan perbedaan pandangan soal laba, AI, dan risiko pasar."}</h2>
                    <p className={adpNewsListingStyles.description}>{"Target S&P 500 untuk 2027 dari para analis berkisar 6.100 hingga 9.000, mencerminkan perbedaan pandangan mengenai valuasi, likuiditas, dan monetisasi AI. Salah satu perkiraan menyebut bahwa jika dua perusahaan dikeluarkan, proyeksi pertumbuhan laba i..."}</p>
                    <div className={adpNewsListingStyles.tags}>
                      <div className={adpNewsListingStyles.technical}>Berita Pasar</div>
                      <div className={adpNewsListingStyles.time}>31 menit lalu</div>
                      <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                      <div className={adpNewsListingStyles.time}>Seeking Alpha</div>
                      <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                      <div className={adpNewsListingStyles.signalContainer}>
                        <div className={adpNewsListingStyles.signal} style={{ color: "#7E8288" }}>Netral</div>
                      </div>
                    </div>
                  </div>
                  <div className={adpNewsListingStyles.newsImage}>
                    <PageImage file="bc1f17afb153cb3c520e0da6aa49475ece3b8840f8fb90cd1d0890fb3de4.webp" width={180} height={90} alt="Target S&P 500 untuk 2027 dari analis berkisar 6.100–9.000, dengan perbedaan pandangan soal laba, AI, dan risiko pasar." />
                  </div>
                </div>
              </span>
            </PageLink>
            {DETAIL_LINKS_2.map((item, index) => (
              <PageLink key={index} className={adpNewsListingStyles.detailLink} href={item.href} target="_self">
                <span>
                  <div className={adpNewsListingStyles.newsContainer}>
                    <div className={adpNewsListingStyles.listItem}>
                      <h2 className={adpNewsListingStyles.title}>{item.title}</h2>
                      <p className={adpNewsListingStyles.description}>{item.description}</p>
                      <div className={adpNewsListingStyles.tags}>
                        <div className={adpNewsListingStyles.technical}>{item.technical}</div>
                        <div className={adpNewsListingStyles.time}>{item.time}</div>
                        <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                        <div className={adpNewsListingStyles.time}>{item.time2}</div>
                        <span className={adpNewsListingStyles.tagSeparator} aria-hidden={true}>·</span>
                        <div className={adpNewsListingStyles.signalContainer}>
                          <div className={adpNewsListingStyles.signal} style={{ color: item.color }}>{item.signal}</div>
                          <PageImage file={item.image} width={12} height={12} alt="news icon" />
                        </div>
                      </div>
                    </div>
                    <div className={adpNewsListingStyles.newsImage}>
                      <PageImage file={item.image2} width={180} height={90} alt={item.title} />
                    </div>
                  </div>
                </span>
              </PageLink>
            ))}
          </div>
          <div className={newsListingPageStyles.loadMoreSentinel} />
        </div>
        <aside className={cn(newsListingPageStyles.newsListAside, newsListingPageStyles.categoryFilters)}>
          <CategoryAccordion />
        </aside>
      </div>
    </div>
  );
}
