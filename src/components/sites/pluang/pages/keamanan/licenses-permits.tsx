import { PageImage } from "../../shared/page-image";
import licensesPermitsStyles from "./licenses-permits.module.css";
import regulatedStyles from "./regulated.module.css";
import electronicSystemStyles from "./electronic-system.module.css";

const GRID_ITEMS = [
  {
    image: "newUSSecurity.webp",
    cardTitle: "Saham AS, Indeks Saham AS, dan Options",
    text: "Saham AS (termasuk ETF, Indeks Saham AS, dan Options) difasilitasi oleh PT PG Berjangka sebagai Perantara Pedagang Derivatif Keuangan yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK) untuk produk derivatif keuangan dengan aset dasar berupa Efek. Transaksi dicatat pada Jakarta Futures Exchange (JFX) dan Kliring Berjangka Indonesia (KBI). Selain itu, PT PG Berjangka juga merupakan Pialang Berjangka yang berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti).",
  },
  {
    image: "newCryptoSecurity.webp",
    cardTitle: "Aset Crypto, Crypto Futures, dan Tokenized Stock",
    text: "Aset Crypto (termasuk Tokenized Stock) dan Derivatif Aset Keuangan Digital (Crypto Futures) difasilitasi oleh PT Bumi Santosa Cemerlang sebagai Pedagang Aset Keuangan Digital yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK). Transaksi difasilitasi oleh Central Finansial X (CFX) dan dijamin oleh Kliring Komoditi Indonesia (KKI).",
  },
  {
    image: "newIDSSSecurity.webp",
    cardTitle: "Indonesian Stocks",
    text: "Saham Indonesia (oleh PT Sarana Santosa Sejati sebagai Mitra Pemasaran Perantara Pedagang Efek Level II yang bekerja sama dengan PT Pluang Maju Sekuritas sebagai Perusahaan Efek) berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK).",
  },
  {
    image: "newMFSecurity.webp",
    cardTitle: "Reksa Dana",
    text: "Reksa Dana oleh PT Sarana Santosa Sejati (Pluang Grow), sebagai Agen Penjual Efek Reksa Dana (APERD) yang berlisensi dan diawasi oleh OJK.",
  },
  {
    image: "newGoldSecurity.webp",
    cardTitle: "Emas",
    text: "Emas oleh PT Pluang Emas Sejahtera, terdaftar sebagai Pedagang Fisik Emas Digital yang berlisensi dan diawasi oleh Bappebti. Transaksi dicatat oleh Bursa Komoditi dan Derivatif Indonesia (ICDX) dan Indonesia Clearing House (ICH).",
  },
  {
    image: "newGoldSecurity.webp",
    cardTitle: "Komoditas",
    text: "Commodity Trading oleh PT PG Berjangka sebagai Pialang Berjangka yang berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti). Transaksi dicatat oleh Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).",
  },
];

const GRID_ITEMS_2 = [
  { image: "PGBLogo.webp", itemName: "PT PG Berjangka", itemDetail: "005506.01/", itemDetail2: "DJAI.PSE/08/2022" },
  { image: "BCLogo.webp", itemName: "PT Bumi Santosa Cemerlang", itemDetail: "001302.01/", itemDetail2: "DJAI.PSE/10/2021" },
  {
    image: "pluangGrowLogo.webp",
    itemName: "PT Sarana Santosa Sejati (Pluang Grow)",
    itemDetail: "000994.02/",
    itemDetail2: "DJAI.PSE/07/2022",
  },
  {
    image: "pluangEmasLogo.webp",
    itemName: "PT Pluang Emas Sejahtera (Pluang Emas)",
    itemDetail: "001419.01/",
    itemDetail2: "DJAI.PSE/10/2021",
  },
];

export function LicensesPermits() {
  return (
    <div className={licensesPermitsStyles.container} id="lisensi-dan-izin">
      <div className="body-container">
        <div className={regulatedStyles.heading}>Apakah Pluang teregulasi?</div>
        <div className={regulatedStyles.headerContainer}>
          <div className={regulatedStyles.subheading}>Lisensi dan Izin Pluang</div>
        </div>
        <div className={regulatedStyles.description}>Setiap produk yang disediakan Pluang memiliki izin resmi yang diberikan oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti), Otoritas Jasa Keuangan Indonesia (OJK), dan/atau Bank Indonesia, dan terdaftar sesuai dengan peraturan perundang-undangan di Republik Indonesia dalam menyediakan produk dan layanan tertentu.</div>
        <div className={regulatedStyles.gridContainer}>
          {GRID_ITEMS.map((item, index) => (
            <div key={index} className={regulatedStyles.gridItem}>
              <div className={regulatedStyles.card}>
                <div className={regulatedStyles.cardHeader}>
                  <PageImage file={item.image} width={40} height={40} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  <div className={regulatedStyles.cardTitle}>{item.cardTitle}</div>
                </div>
                <div className={regulatedStyles.cardBody}><span>{item.text}<br /></span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="body-container">
        <div className={electronicSystemStyles.heading}>Izin Penyelenggara Sistem Elektronik (PSE)</div>
        <div className={electronicSystemStyles.description}>Selain itu, platform investasi berbasis digital memerlukan izin Penyelenggara Sistem Elektronik (PSE) yang dikeluarkan oleh Kementerian Komunikasi dan Digital (Komdigi) sebelum dapat beroperasi secara legal. Izin ini bertujuan untuk mengatur dan menjamin kualitas pelayanan platform investasi kepada masyarakat. Pluang telah memperoleh lisensi PSE sebagai berikut:</div>
        <div className={electronicSystemStyles.gridContainer}>
          {GRID_ITEMS_2.map((item, index) => (
            <div key={index} className={electronicSystemStyles.gridItem}>
              <PageImage file={item.image} width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={electronicSystemStyles.itemName}>{item.itemName}</div>
              <div className={electronicSystemStyles.itemDetails}>
                <div className={electronicSystemStyles.itemDetail}>{item.itemDetail}</div>
                <div className={electronicSystemStyles.itemDetail}>{item.itemDetail2}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
