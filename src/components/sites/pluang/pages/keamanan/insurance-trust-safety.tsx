import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./insurance-trust-safety.module.css";

const GRID_ITEMS = [
  {
    image: "kbiLogo.webp",
    cardTitle: "Kliring Berjangka Indonesia (KBI)",
    cardDescription: "KBI adalah Badan Usaha Milik Negara (BUMN), dengan perlindungan asuransi penuh, yang merupakan mitra kustodian kami untuk produk Saham AS.",
  },
  {
    image: "liringIndoLogo.webp",
    cardTitle: "Kliring Komoditi Indonesia (KKI)",
    cardDescription: "KKI adalah lembaga kliring milik swasta dengan perlindungan asuransi penuh untuk semua Aset Crypto yang dijual di Pluang.",
  },
];

const GRID_ITEMS_2 = [
  {
    image: "fireblocksLogo.webp",
    cardTitle: "Fireblocks",
    cardDescription: "Asuransi hingga US$30 juta berlaku untuk semua dana yang disimpan di Fireblocks. Fireblocks adalah kustodian aset crypto terkemuka di dunia.",
  },
  {
    image: "brinksLogo.webp",
    cardTitle: "PT Brinks Solutions Indonesia",
    cardDescription: "PT Brinks Solutions Indonesia (Brink's) adalah penyedia layanan penyimpanan aman kelas dunia, dipilih oleh Indonesia Clearing House (ICH) dan PT ICDX Logistik Berikat (ILB) sebagai lembaga penyimpanan emas berlisensi di Indonesia. Semua emas diasuransikan penuh dan disimpan dengan protokol keamanan ketat oleh Brink's.",
  },
];

const GRID_ITEMS_3 = [
  {
    image: "idCoinCustodian.webp",
    cardTitle: "Indonesian Coin Custodian (ICC)",
    cardDescription: "ICC merupakan dompet penyimpanan crypto yang diatur di bawah regulator Indonesia, Badan Pengawas Perdagangan Berjangka Indonesia (Bappebti). ICC memfasilitasi penyimpanan margin pengguna dalam bentuk crypto untuk mendukung transaksi Crypto Futures di Pluang.",
  },
  {
    image: "ilbLogo.webp",
    cardTitle: "PT ICDX Logistik Berikat (ILB)",
    cardDescription: "Pluang bermitra dengan PT ICDX Logistik Berikat (ILB) yang menyediakan perlindungan asuransi penuh untuk pembelian emas di Pluang.",
  },
];

export function InsuranceTrustSafety() {
  return (
    <div className="body-container" id="asuransi">
      <div className={styles.heading}>Apa yang terjadi pada dana saya jika Pluang berhenti beroperasi?</div>
      <div className={styles.subtitle}>Semua dana pengguna disimpan dalam entitas berlisensi dan dalam rekening terpisah yang tidak akan bercampur dengan rekening operasional Pluang. Dengan pengawasan penuh regulator, Pluang tidak dapat menarik uang dari rekening terpisah pengguna kecuali terkait dengan transaksi pengguna. Dana pengguna diasuransikan oleh masing-masing entitas berlisensi dan akan tetap aman jika sewaktu-waktu Pluang berhenti beroperasi.</div>
      <div className={styles.gridContainer}>
        {GRID_ITEMS.map((item, index) => (
          <div key={index} className={styles.gridItem}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <PageImage file={item.image} width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                <div className={styles.cardTitle}>{item.cardTitle}</div>
              </div>
              <div className={styles.cardDescription}>{item.cardDescription}</div>
            </div>
          </div>
        ))}
        <div className={styles.gridItem}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <PageImage file="sipfLogo.webp" width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.cardTitle}>Securities Investor Protection Fund (SIPF)</div>
            </div>
            <div className={styles.cardDescription}>Aset nasabah dilindungi oleh Securities Investor Protection Fund (SIPF), lembaga perlindungan investor yang diawasi oleh Otoritas Jasa Keuangan (OJK). Lembaga ini menyediakan kompensasi hingga Rp100 juta per investor jika terdapat kerugian yang terbukti akibat kelalaian atau pelanggaran oleh broker.</div>
            <PageLink href="https://indonesiasipf.co.id/en">
              <div className={styles.cardLink}>
                <span className={styles.linkText}>Pelajari lebih lanjut tentang SIPF</span>
                <PageImage file="arrowRightBlue-4aa0.webp" width={24} height={24} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              </div>
            </PageLink>
          </div>
        </div>
        <div className={styles.gridItem}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <PageImage file="ichLogo.webp" width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.cardTitle}>International Clearing House (ICH)</div>
            </div>
            <div className={styles.cardDescription}>ICH adalah lembaga kliring milik swasta dengan perlindungan asuransi penuh untuk semua produk emas yang dijual di Pluang.</div>
          </div>
        </div>
        <div className={styles.gridItem}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <PageImage file="llcLogo.webp" width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.cardTitle}>{"Alpaca Securities LLC "}</div>
            </div>
            <div className={styles.cardDescription}>Alpaca Securities LLC melindungi pengguna dalam bentuk keamanan hingga US$30 juta, dan uang tunai hingga US$1 juta.</div>
            <PageLink href="https://alpaca.markets/blog/alpaca-introduces-excess-sipc-coverage-bolstering-commitment-towards-enhanced-protection/">
              <div className={styles.cardLink}>
                <span className={styles.linkText}>Pelajari lebih lanjut tentang kelebihan cakupan SIPC oleh Alpaca</span>
                <PageImage file="arrowRightBlue-4aa0.webp" width={24} height={24} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              </div>
            </PageLink>
          </div>
        </div>
        {GRID_ITEMS_2.map((item, index) => (
          <div key={index} className={styles.gridItem}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <PageImage file={item.image} width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                <div className={styles.cardTitle}>{item.cardTitle}</div>
              </div>
              <div className={styles.cardDescription}>{item.cardDescription}</div>
            </div>
          </div>
        ))}
        <div className={styles.gridItem}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <PageImage file="automaticVaults.webp" width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              <div className={styles.cardTitle}>Atomic Vaults</div>
            </div>
            <div className={styles.cardDescription}>Atomic Vaults LLC melindungi pengguna dalam bentuk keamanan hingga $500,000 untuk sekuritas dan hingga $250,000 tunai untuk gabungan Saham AS dan Options.</div>
            <PageLink href="https://www.atomicvaults.com/disclosures">
              <div className={styles.cardLink}>
                <span className={styles.linkText}>Pelajari lebih lanjut tentang kelebihan cakupan SIPC oleh Atomic Vaults</span>
                <PageImage file="arrowRightBlue-4aa0.webp" width={24} height={24} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
              </div>
            </PageLink>
          </div>
        </div>
        {GRID_ITEMS_3.map((item, index) => (
          <div key={index} className={styles.gridItem}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <PageImage file={item.image} width={40} height={40} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                <div className={styles.cardTitle}>{item.cardTitle}</div>
              </div>
              <div className={styles.cardDescription}>{item.cardDescription}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
