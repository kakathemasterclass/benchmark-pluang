import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./transactions-custodian-partners.module.css";

const ASSET_ROWS = [
  {
    image: "goldIconSafety.webp",
    assetTitle: "Emas",
    detailText: <>{"Seluruh transaksi dicatat oleh "}<PageLink href="https://www.icdx.co.id" target="_blank">Bursa Komoditi dan Derivatif Indonesia (ICDX)</PageLink>{" dan "}<PageLink href="https://www.ich.co.id" target="_blank">Indonesia Clearing House (ICH)</PageLink>.</>,
    detailText2: <>{"Seluruh Emas disimpan di tempat penyimpanan milik "}<PageLink href="https://brinks-idn.com" target="_blank">{"PT Brinks Solutions Indonesia (Brink's)"}</PageLink>{", penyedia layanan penyimpanan aman, yang ditunjuk oleh Indonesia Clearing House (ICH) dan "}<PageLink href="https://www.ilb.co.id" target="_blank">PT ICDX Logistik Berikat (ILB)</PageLink>{" sebagai tempat penyimpanan emas resmi dan berlisensi di Indonesia. Semua emas diasuransikan sepenuhnya dan disimpan oleh Brink's dengan keamanan tinggi."}</>,
  },
  {
    image: "usStocksIconSafety.webp",
    assetTitle: "Saham AS, ETF & Yield USD (PALN)",
    detailText: <>Seluruh transaksi dicatat dalam Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).<br /><br />Transaksi dieksekusi melalui mekanisme PALN (Penyaluran Amanat Luar Negeri), dimana setiap amanat nasabah diteruskan ke bursa luar negeri, dan bukan CFD (Contract for Difference).</>,
    detailText2: <>{"Pluang bekerja sama dengan "}<PageLink href="https://alpaca.markets/" target="_blank">Alpaca Securities LLC</PageLink>, broker berlisensi di Amerika Serikat. Alpaca beroperasi sesuai dengan peraturan Komisi Sekuritas dan Bursa Amerika Serikat (United States Securities and Exchange Commission atau SEC) dan merupakan anggota Otoritas Regulasi Industri Keuangan (Financial Industry Regulatory Authority atau FINRA).<br />{" Seluruh dana USD disimpan di bank kustodian yang berbasis di AS dengan Rating AA-Fitch, BMO Harris."}<br />{" Rincian kepemilikan saham individu dapat diakses melalui "}<PageLink href="https://www.sitna-kbi.com/" target="_blank">SITNa</PageLink>, di mana seluruh transaksi KBI dicatat.</>,
  },
  {
    image: "optionsIconSafety.webp",
    assetTitle: "Options",
    detailText: "Seluruh transaksi dicatat dalam Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).",
    detailText2: <>{"Pluang bekerja sama dengan "}<PageLink href="https://www.atomicvaults.com/" target="_blank">Atomic Vaults LLC</PageLink>, broker berlisensi di Amerika Serikat. Atomic Vaults beroperasi sesuai dengan peraturan Komisi Sekuritas dan Bursa Amerika Serikat (United States Securities and Exchange Commission atau SEC) dan merupakan anggota Otoritas Regulasi Industri Keuangan (Financial Industry Regulatory Authority atau FINRA).<br />Seluruh dana USD disimpan di bank kustodian yang berbasis di AS dengan Rating AA-Fitch, BMO Harris.<br />{"Rincian kepemilikan saham individu dapat diakses melalui "}<PageLink href="https://www.sitna-kbi.com/" target="_blank">SITNa</PageLink>, di mana seluruh transaksi KBI dicatat.</>,
  },
  {
    image: "cryptoIconSafety.webp",
    assetTitle: "Aset Crypto dan Tokenized Stock",
    detailText: <>{"Seluruh transaksi dicatat dalam PT "}<PageLink href="https://www.cfx.co.id/en/members" target="_blank">Central Finansial X (CFX)</PageLink>{" dan dijamin oleh Kliring Komoditi Indonesia (KKI)."}</>,
    detailText2: <>{"Aset Crypto (termasuk Tokenized Stock) disimpan di "}<PageLink href="https://www.fireblocks.com/" target="_blank">Fireblocks</PageLink>, penyimpanan Aset Crypto terkemuka #1 di dunia dengan kriptografi Komputasi Multi-pihak (Multi-party Computation atau MPC) untuk mengamankan aset Aset Crypto.</>,
  },
  {
    image: "futuresIconSafety.webp",
    assetTitle: "Crypto Futures (Kontrak Perpetual)",
    detailText: <>{"Seluruh transaksi dicatat dalam "}<PageLink href="https://www.cfx.co.id/en/members" target="_blank">Central Finansial X (CFX)</PageLink>{" dan dijamin oleh Kliring Komoditi Indonesia (KKI)."}</>,
    detailText2: <>{"Seluruh margin untuk Crypto Futures disimpan oleh "}<PageLink href="https://www.kliringkomoditi.id/id/members-partners/" target="_blank">Kliring Komoditi Indonesia (KKI)</PageLink>{" dan Indonesian Coin Custodian (ICC). ICC menyimpan Aset Crypto di Fireblocks dengan cryptography multi-party computation (MPC) untuk mengamankan margin Crypto Futures dengan aman."}</>,
  },
  {
    image: "idssStocksIconSafety.webp",
    assetTitle: "Saham ID",
    detailText: <>{"Seluruh transaksi dicatat dan dijamin oleh "}<PageLink href="https://www.idclear.co.id" target="_blank">Kliring Penjaminan Efek Indonesia (KPEI)</PageLink>.</>,
    detailText2: <>{"Aset dan dana dicatatkan dan disimpan oleh "}<PageLink href="https://www.ksei.co.id/id" target="_blank">PT Kustodian Sentral Efek Indonesia (KSEI)</PageLink>.</>,
  },
  {
    image: "mutualFundsIconSafety.webp",
    assetTitle: "Reksa Dana",
    detailText: <>{"Seluruh transaksi difasilitasi oleh "}<PageLink href="https://www.ksei.co.id/id" target="_blank">Kustodian Sentral Efek Indonesia (KSEI)</PageLink>.</>,
    detailText2: <>Setiap Reksa Dana menyimpan dana pada masing-masing mitra kustodian (bank nasional).<br />{" Rincian masing-masing bank kustodian Reksa Dana dapat dilihat di sini."}<br />{" Rincian kepemilikan Reksa Dana per unit dapat diakses melalui AKSes."}</>,
  },
  {
    image: "commoditiesIconSafety.webp",
    assetTitle: "Komoditas",
    detailText: "Seluruh transaksi dicatat oleh Jakarta Futures Exchange (JFX) dan dijamin oleh Kliring Berjangka Indonesia (KBI).",
    detailText2: "Pluang menyimpan dana nasabah dalam rekening terpisah yang telah disetujui oleh Bappebti dan sepenuhnya terpisah dari rekening operasional perusahaan.",
  },
];

export function TransactionsCustodianPartners() {
  return (
    <div className={styles.wrapper}>
      <div className="body-container">
        <div className={styles.heading}>Transaksi dan Mitra Kustodian Kami</div>
        <div className={styles.headerRow}>
          <div className={styles.headerAssetType}>
            <span className={styles.headerText}>Tipe Aset</span>
          </div>
          <div className={styles.headerTransactions}>
            <span className={styles.headerText}>Transaksi</span>
          </div>
          <div className={styles.headerCustodian}>
            <span className={styles.headerText}>Mitra Kustodian</span>
          </div>
        </div>
        {ASSET_ROWS.map((item, index) => (
          <div key={index} className={styles.assetRow}>
            <div className={styles.assetTypeCol}>
              <div className={styles.assetTypeContent}>
                <PageImage file={item.image} width={64} height={64} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                <div className={styles.assetTitleWrapper}>
                  <span className={styles.assetTitle}>{item.assetTitle}</span>
                </div>
              </div>
            </div>
            <div className={styles.detailsCol}>
              <div className={styles.detailsContent}>
                <div className={styles.detailItemTrans}>
                  <div className={styles.mobileTitle}>
                    <span className={styles.mobileTitleText}>Transaksi</span>
                  </div>
                  <span className={styles.detailText}>{item.detailText}</span>
                </div>
                <div className={styles.detailItemCust}>
                  <div className={styles.mobileTitle}>
                    <span className={styles.mobileTitleText}>Mitra Kustodian</span>
                  </div>
                  <span className={styles.detailText}>{item.detailText2}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
