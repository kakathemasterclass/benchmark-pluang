export interface Digest {
  date: string;
  dateTime: string;
  timestamp: string;
  title: string;
  sentiments: { symbol: string; change: number }[];
  summaries: string[];
}

/** Every digest the source listed up to 30 December 2026, newest first. */
export const DIGESTS: Digest[] = [
  {
    date: "2026-12-30",
    dateTime: "2026-12-30T09:25:56.763Z",
    timestamp: "30 Des 2026, 16:25 WIB",
    title: "Nasdaq turun 0,6% hari Selasa, paling dalam di Wall Street",
    sentiments: [
      { symbol: "NASDAQ", change: -0.6 },
      { symbol: "IHSG", change: 0.6 },
      { symbol: "BTC/IDR", change: -0.04 },
    ],
    summaries: [
      "Nasdaq turun 0,6% ke 27.755,8 poin di sesi Selasa, paling lemah di antara indeks utama AS di hari yang merah buat Wall Street.",
      "IHSG nutup sesi perdagangan terakhir tahun ini dengan naik 0,6% ke 5.151,5 poin, dan IDX 30 ikut naik 0,47% ke 308,1 poin.",
      "Bitcoin nyaris nggak gerak, turun tipis 0,04% di Rp898,4 juta di snapshot Pluang, sesi yang datar buat koin terbesar ini.",
    ],
  },
  {
    date: "2026-12-29",
    dateTime: "2026-12-29T09:26:01.761Z",
    timestamp: "29 Des 2026, 16:26 WIB",
    title: "Saham AS turun tipis hari Senin, NASDAQ melemah 0,28%",
    sentiments: [
      { symbol: "NASDAQ", change: -0.28 },
      { symbol: "IHSG", change: -1.03 },
      { symbol: "BTC/IDR", change: 0.77 },
    ],
    summaries: [
      "NASDAQ turun 0,28% ke 27.924,6 poin hari Senin, koreksi tipis buat Wall Street.",
      "IHSG ditutup Selasa di 5.120,6 poin, anjlok 1,03%, sesi yang berat dan bikin pasar saham RI merah pekat.",
      "Bitcoin diperdagangkan di Rp898,7 juta per pukul 16:26 WIB, naik 0,77%, sementara Ethereum dan Solana naik lebih kencang lagi.",
    ],
  },
  {
    date: "2026-12-28",
    dateTime: "2026-12-28T09:25:57.899Z",
    timestamp: "28 Des 2026, 16:25 WIB",
    title: "Bitcoin anjlok 2,54% dan IHSG melemah 0,3% pada Senin",
    sentiments: [
      { symbol: "NASDAQ", change: 0.5 },
      { symbol: "IHSG", change: -0.3 },
      { symbol: "BTC/IDR", change: -2.54 },
    ],
    summaries: [
      "Bursa saham AS libur pada Jumat, 25 Des. Angka berikut berasal dari sesi Kamis, 24 Des. NASDAQ ditutup di 28.003,5 poin pada Kamis, naik 0,5%, kenaikan tipis yang juga dibarengi S&P 500 dan DJIA yang sama-sama menguat.",
      "IHSG turun tipis 0,3% ke 5.173,9 poin di hari Senin, sementara IDX 30 melemah 0,19% ke 308,2 poin.",
      "Bitcoin anjlok 2,54% ke Rp891,9 juta per snapshot pukul 16:25 WIB, hari yang berat buat kripto, dan Ethereum turun lebih dalam lagi, minus 3,69%.",
    ],
  },
  {
    date: "2026-12-25",
    dateTime: "2026-12-25T09:26:09.630Z",
    timestamp: "25 Des 2026, 16:26 WIB",
    title: "Wall Street ditutup menguat Kamis, NASDAQ naik 0,5%",
    sentiments: [
      { symbol: "NASDAQ", change: 0.5 },
      { symbol: "IHSG", change: 0.05 },
      { symbol: "BTC/IDR", change: 3.88 },
    ],
    summaries: [
      "NASDAQ naik 0,5% ke 28.003,5 poin pada Kamis, kenaikan tipis di sesi.",
      "Bursa saham Indonesia libur hari ini. Angka berikut berasal dari sesi perdagangan terakhir. IHSG nyaris nggak bergerak di sesi terakhirnya, ditutup di 5.189,2 poin atau naik 0,05%, sementara IDX 30 naik tipis 0,13% ke 308,8 poin.",
      "Bitcoin melonjak 3,88% ke Rp921,7 juta per pukul 16:26 WIB, reli kuat seiring meredanya ketegangan geopolitik yang mengangkat pasar.",
    ],
  },
  {
    date: "2026-12-24",
    dateTime: "2026-12-24T09:25:59.759Z",
    timestamp: "24 Des 2026, 16:25 WIB",
    title: "Saham AS kompak naik hari Rabu, NASDAQ menguat 0,99%",
    sentiments: [
      { symbol: "NASDAQ", change: 0.99 },
      { symbol: "IHSG", change: 0.05 },
      { symbol: "BTC/IDR", change: 2.28 },
    ],
    summaries: [
      "NASDAQ naik 0,99% ke 27.800,8 poin di sesi Rabu, dan S&P 500 serta DJIA juga ditutup menguat dengan solid.",
      "Bursa saham Indonesia libur hari ini. Angka berikut berasal dari sesi perdagangan terakhir. IHSG nyaris stagnan, cuma naik 0,05% ke 5.189,2 poin, sementara IDX 30 naik 0,13% ke 308,8 poin.",
      "Bitcoin ngegas kencang, melonjak 2,28% ke Rp887,3 juta di snapshot pukul 16.25 WIB setelah AS dan China memperpanjang gencatan perang dagang.",
    ],
  },
  {
    date: "2026-12-23",
    dateTime: "2026-12-23T09:25:56.339Z",
    timestamp: "23 Des 2026, 16:25 WIB",
    title: "NASDAQ turun 1,33% Selasa, Nvidia dan saham chip melemah",
    sentiments: [
      { symbol: "NASDAQ", change: -1.33 },
      { symbol: "IHSG", change: 0.05 },
      { symbol: "BTC/IDR", change: 3.38 },
    ],
    summaries: [
      "NASDAQ anjlok 1,33% ke 27.528,3 poin hari Selasa, karena Nvidia dan saham chip lain melemah setelah Match Act disahkan.",
      "IHSG nyaris nggak gerak, ditutup di 5.189,2 poin, naik 0,05%, jelang libur Natal.",
      "Bitcoin melesat 3,38% ke Rp867,6 juta, naik kencang setelah Anthropic merilis riset kriptografi terbaru.",
    ],
  },
  {
    date: "2026-12-22",
    dateTime: "2026-12-22T09:25:56.030Z",
    timestamp: "22 Des 2026, 16:25 WIB",
    title: "Wall Street naik tipis Senin, S&P 500 menguat 0,66%",
    sentiments: [
      { symbol: "NASDAQ", change: 0.26 },
      { symbol: "IHSG", change: -0.1 },
      { symbol: "BTC/IDR", change: 0.81 },
    ],
    summaries: [
      "NASDAQ naik 0,26% ke 27.897,9 poin pada Senin, kalah dari S&P 500 yang menguat 0,66%, jadi sesinya positif tapi kalem.",
      "IHSG turun tipis 0,1% ke 5.186,4 poin pada Selasa, nyaris datar dan memutus tren naik beruntun sebelumnya.",
      "Bitcoin naik 0,81% ke Rp839,2 juta per pukul 16:25 WIB, menguat solid meski Ethereum dan Solana justru melemah.",
    ],
  },
  {
    date: "2026-12-21",
    dateTime: "2026-12-21T09:26:06.733Z",
    timestamp: "21 Des 2026, 16:26 WIB",
    title: "Wall Street kompak menguat Jumat, NASDAQ naik 1,53%",
    sentiments: [
      { symbol: "NASDAQ", change: 1.53 },
      { symbol: "IHSG", change: 0.01 },
      { symbol: "BTC/IDR", change: -2.88 },
    ],
    summaries: [
      "NASDAQ melompat 1,53% ke 27.826,8 poin di sesi Jumat, kenaikan paling kencang di antara indeks utama AS di hari yang kompak hijau.",
      "IHSG nyaris nggak gerak di sesi Senin, cuma naik tipis 0,01% ke 5.191,8 poin, jadi pasarnya datar tanpa arah yang jelas.",
      "Bitcoin anjlok 2,88% ke Rp832,6 juta di snapshot pukul 16:26 WIB, sementara Ethereum dan Solana turun lebih dalam lagi di hari yang penuh tekanan jual buat koin-koin besar.",
    ],
  },
  {
    date: "2026-12-18",
    dateTime: "2026-12-18T09:25:55.037Z",
    timestamp: "18 Des 2026, 16:25 WIB",
    title: "NASDAQ naik 4,39% hari Kamis, semua indeks AS menguat",
    sentiments: [
      { symbol: "NASDAQ", change: 4.39 },
      { symbol: "IHSG", change: 2.57 },
      { symbol: "BTC/IDR", change: -0.59 },
    ],
    summaries: [
      "NASDAQ ditutup di 27.406,3 poin pada Kamis, melesat 4,39% dan memimpin reli kencang Wall Street.",
      "IHSG ditutup di 5.191,5 poin pada Jumat, naik kencang 2,57%.",
      "Bitcoin turun 0,59% ke Rp823,2 juta, sementara JPMorgan bilang posisi trader bitcoin udah berubah jadi sangat bearish gara-gara kekhawatiran soal komputer kuantum.",
    ],
  },
  {
    date: "2026-12-17",
    dateTime: "2026-12-17T09:26:02.760Z",
    timestamp: "17 Des 2026, 16:26 WIB",
    title: "NASDAQ melonjak 2,04% di hari Rabu, Wall Street kompak naik",
    sentiments: [
      { symbol: "NASDAQ", change: 2.04 },
      { symbol: "IHSG", change: -0.29 },
      { symbol: "BTC/IDR", change: 2.85 },
    ],
    summaries: [
      "NASDAQ melonjak 2,04% ke 26.252,7 poin di sesi Rabu, reli kuat yang juga bikin S&P 500 naik 1,17%.",
      "IHSG turun tipis 0,29% ke 5.061,3 poin hari Kamis, sementara IDX 30 melemah sedikit lebih dalam, minus 0,64%.",
      "Bitcoin naik 2,85% ke Rp828,1 juta di snapshot pukul 16:26 WIB, bagian dari penguatan solid yang juga bikin Ethereum naik 4,03%.",
    ],
  },
  {
    date: "2026-12-16",
    dateTime: "2026-12-16T09:26:00.221Z",
    timestamp: "16 Des 2026, 16:26 WIB",
    title: "Wall Street kompak turun Selasa, DJIA paling parah 1,62%",
    sentiments: [
      { symbol: "NASDAQ", change: -0.86 },
      { symbol: "IHSG", change: -0.87 },
      { symbol: "BTC/IDR", change: -2.17 },
    ],
    summaries: [
      "Aksi jual di bursa AS hari Selasa paling kerasa di DJIA yang ditutup di 47.713,5 poin, turun 1,62%, sementara NASDAQ lebih tahan banting tapi tetap melemah 0,86% ke 25.728,5 poin.",
      "IHSG ditutup di 5.076 poin hari Rabu, turun 0,87%, sesi yang jelas lesu dengan IDX 30 ikut melemah 0,99%.",
      "Bitcoin anjlok 2,17% ke Rp805,3 juta per 16:26 WIB, nambah panjang kerugian berat yang menurut The Block mengarah ke bear market terburuk Bitcoin dalam bertahun-tahun.",
    ],
  },
  {
    date: "2026-12-15",
    dateTime: "2026-12-15T09:26:12.211Z",
    timestamp: "15 Des 2026, 16:26 WIB",
    title: "NASDAQ turun 1,37% pada Senin, Wall Street kompak melemah",
    sentiments: [
      { symbol: "NASDAQ", change: -1.37 },
      { symbol: "IHSG", change: -0.97 },
      { symbol: "BTC/IDR", change: -4.84 },
    ],
    summaries: [
      "NASDAQ anjlok 1,37% ke 25.951,6 poin pada Senin, memimpin pelemahan tajam yang merata di Wall Street.",
      "IHSG ditutup di 5.120,5 poin pada Selasa, turun 0,97%, tertekan aksi jual sambil investor nunggu data pengangguran China dan inflasi produsen AS.",
      "Bitcoin ambles 4,84% ke Rp821,3 juta, keseret aksi jual di pasar saham dan penjualan akhir tahun buat ngunci kerugian pajak.",
    ],
  },
  {
    date: "2026-12-14",
    dateTime: "2026-12-14T09:25:58.327Z",
    timestamp: "14 Des 2026, 16:25 WIB",
    title: "NASDAQ melesat 1,28% pada Jumat, sementara Dow turun 0,31%",
    sentiments: [
      { symbol: "NASDAQ", change: 1.28 },
      { symbol: "IHSG", change: -0.46 },
      { symbol: "BTC/IDR", change: -2.84 },
    ],
    summaries: [
      "NASDAQ melesat 1,28% ke 26.312,8 poin pada Jumat, sesi yang kinclong dan jauh ninggalin indeks utama AS lainnya.",
      "IHSG ditutup di 5.170,5 poin pada Senin, turun 0,46%, melemah tipis saat investor fokus ke APBN dan keputusan suku bunga jelang akhir tahun.",
      "Bitcoin anjlok 2,84% ke Rp863 juta per pukul 16:25 WIB, bikin Desember makin berat, dengan beberapa bank sentral besar diperkirakan naikin suku bunga pekan ini.",
    ],
  },
  {
    date: "2026-12-11",
    dateTime: "2026-12-11T09:26:00.161Z",
    timestamp: "11 Des 2026, 16:26 WIB",
    title: "NASDAQ anjlok 3,25% hari Kamis, Wall Street kompak merah",
    sentiments: [
      { symbol: "NASDAQ", change: -3.25 },
      { symbol: "IHSG", change: -2.22 },
      { symbol: "BTC/IDR", change: -2.29 },
    ],
    summaries: [
      "NASDAQ ditutup di 25.980,1 poin pada Kamis, ambles 3,25%, sesi jual besar-besaran yang ikut bikin S&P 500 dan DJIA turun tajam.",
      "IHSG ambles 2,22% ke 5.194,5 poin di hari Jumat, tekanan jual mendominasi pas Andi Amran Sulaiman resmi terpilih jadi wapres.",
      "Bitcoin turun tajam 2,29% ke Rp857,4 juta per pukul 16:26 WIB, dan Ethereum sama Solana juga ikut merah.",
    ],
  },
  {
    date: "2026-12-10",
    dateTime: "2026-12-10T09:26:01.412Z",
    timestamp: "10 Des 2026, 16:26 WIB",
    title: "NASDAQ naik 0,6% pada Rabu, S&P 500 nyaris nggak gerak",
    sentiments: [
      { symbol: "NASDAQ", change: 0.6 },
      { symbol: "IHSG", change: 0.95 },
      { symbol: "BTC/IDR", change: -1.3 },
    ],
    summaries: [
      "NASDAQ naik 0,6% ke 26.852,4 poin di sesi Rabu, hari yang solid buat indeks ini, sementara S&P 500 cuma nambah 0,01% dan DJIA turun tipis 0,01%.",
      "IHSG ditutup menguat 0,95% ke 5.312,4 poin pada Kamis, dan IDX 30 ikut naik 0,91% ke 314 poin, sesi yang cukup hijau buat bursa lokal.",
      "Bitcoin turun 1,3% ke Rp877,5 juta per 16:26 WIB, memperdalam aksi jual berat beberapa hari terakhir yang menurut The Block dipicu kekhawatiran soal komputer kuantum.",
    ],
  },
  {
    date: "2026-12-09",
    dateTime: "2026-12-09T09:26:20.142Z",
    timestamp: "9 Des 2026, 16:26 WIB",
    title: "NASDAQ naik 0,9% di sesi Selasa, Dow dan S&P 500 ikut hijau",
    sentiments: [
      { symbol: "NASDAQ", change: 0.9 },
      { symbol: "IHSG", change: -1.68 },
      { symbol: "BTC/IDR", change: 1.1 },
    ],
    summaries: [
      "NASDAQ nutup sesi Selasa dengan naik 0,9% ke 26.691,4 poin, kenaikan solid yang bikin dia jadi yang paling kencang di antara indeks utama AS.",
      "IHSG ditutup di 5.262,6 poin, anjlok 1,68%, sesi yang berat karena semua sektor merah dan sektor energi kena paling dalam.",
      "Bitcoin ada di Rp889,1 juta per 16:26 WIB, naik 1,1%, performa kuat seiring ETF spot Bitcoin di AS kebanjiran dana masuk harian terbesar dalam lebih dari sebulan.",
    ],
  },
  {
    date: "2026-12-08",
    dateTime: "2026-12-08T08:56:07.709Z",
    timestamp: "8 Des 2026, 15:56 WIB",
    title: "NASDAQ turun 1,64% Senin, semua indeks utama AS melemah",
    sentiments: [
      { symbol: "NASDAQ", change: -1.64 },
      { symbol: "IHSG", change: -0.19 },
      { symbol: "BTC/IDR", change: -1.38 },
    ],
    summaries: [
      "Senin yang berat buat Wall Street. NASDAQ ditutup di 26.454,2 poin, anjlok 1,64%, dan semua indeks utama AS kompak di zona merah.",
      "IHSG menutup perdagangan Selasa di 5.347,7 poin, turun tipis 0,19%, sementara IDX 30 melemah 0,39% ke 315,1 poin.",
      "Bitcoin turun 1,38% ke Rp879,6 juta di snapshot pukul 15:56 WIB, dan Ethereum serta Solana jatuh lebih dalam, bikin pasar kripto merah tebal.",
    ],
  },
];
