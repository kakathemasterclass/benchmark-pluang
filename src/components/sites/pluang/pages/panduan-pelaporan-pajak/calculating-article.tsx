import { PageLink } from "../../shared/page-link";
import calculatingArticleStyles from "./calculating-article.module.css";
import individualTaxpayerRateStyles from "./individual-taxpayer-rate.module.css";
import calculateTaxStyles from "./calculate-tax.module.css";

const TABLE_ROWS = [
  { colTier: "I", colAnnual: "0–Rp60jt", colTax: "5%" },
  { colTier: "II", colAnnual: "> Rp60–250jt", colTax: "15% " },
  { colTier: "III", colAnnual: "> Rp250–500jt", colTax: "25% " },
  { colTier: "IV", colAnnual: "> Rp500jt–5M", colTax: "30% " },
  { colTier: "V", colAnnual: "> Rp5M", colTax: "35%" },
];

export function CalculatingArticle() {
  return (
    <div className={calculatingArticleStyles.outerWrapper}>
      <div className="body-container">
        <div className={calculatingArticleStyles.heading}>Perhitungan Tarif Pajak Pasal 17</div>
        <div>
          <div className={individualTaxpayerRateStyles.heading}>Tarif Pajak Penghasilan untuk Wajib Pajak Orang Pribadi</div>
          <div className={individualTaxpayerRateStyles.tableHeader}>
            <div className={individualTaxpayerRateStyles.colTier}>Golongan</div>
            <div className={individualTaxpayerRateStyles.colAnnual}>Lapisan Penghasilan Kena Pajak (PKP)</div>
            <div className={individualTaxpayerRateStyles.colTax}>Pajak (PPh)</div>
          </div>
          {TABLE_ROWS.map((item, index) => (
            <div key={index} className={individualTaxpayerRateStyles.tableRow}>
              <div className={individualTaxpayerRateStyles.colTier}>{item.colTier}</div>
              <div className={individualTaxpayerRateStyles.colAnnual}>{item.colAnnual}</div>
              <div className={individualTaxpayerRateStyles.colTax}>{item.colTax}</div>
            </div>
          ))}
          <div className={individualTaxpayerRateStyles.footerText}>Berdasarkan ketentuan Pasal 17, kita dapat menghitung besarnya pajak yang harus dibayar oleh Wajib Pajak.</div>
        </div>
        <div className={calculateTaxStyles.container}>
          <div className={calculateTaxStyles.gridItem}>
            <div className={calculateTaxStyles.card}>
              <div className={calculateTaxStyles.cardBody}>
                <div className={calculateTaxStyles.section}>
                  <div className={calculateTaxStyles.sectionTitle}>Jumlah Penghasilan Kena Pajak:</div>
                  <div className={calculateTaxStyles.sectionDescription}>= Rp70.000.000</div>
                </div>
                <div className={calculateTaxStyles.section2}>
                  <div className={calculateTaxStyles.sectionTitle}>Perhitungan Pajak:</div>
                  <div>
                    <div className={calculateTaxStyles.sectionDescription}>Rp60.000.000 x 5%</div>
                    <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp3.000.000</div>
                    <div className={calculateTaxStyles.sectionDescription}>Rp10.000.000 x 15%</div>
                    <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp1.500.000</div>
                  </div>
                </div>
                <div className={calculateTaxStyles.section3}>
                  <div className={calculateTaxStyles.sectionTitle}>Jumlah Pajak:</div>
                  <div className={calculateTaxStyles.sectionDescription}>Rp3.000.000 + Rp1.500.000</div>
                  <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp4.500.000</div>
                </div>
              </div>
            </div>
          </div>
          <div className={calculateTaxStyles.gridItem}>
            <div className={calculateTaxStyles.card}>
              <div className={calculateTaxStyles.cardBody}>
                <div className={calculateTaxStyles.section}>
                  <div className={calculateTaxStyles.sectionTitle}>Jumlah Penghasilan Kena Pajak:</div>
                  <div className={calculateTaxStyles.sectionDescription}>= Rp300.000.000</div>
                </div>
                <div className={calculateTaxStyles.section2}>
                  <div className={calculateTaxStyles.sectionTitle}>Jumlah Penghasilan Kena Pajak:</div>
                  <div>
                    <div className={calculateTaxStyles.sectionDescription}>Rp60.000.000 x 5%</div>
                    <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp3.000.000</div>
                    <div className={calculateTaxStyles.sectionDescription}>(Rp250.000.000 - Rp60.000.000) x 15%</div>
                    <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp28.500.000</div>
                    <div className={calculateTaxStyles.sectionDescription}>(Rp300.000.000 - Rp250.000.000) x 25%</div>
                    <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp12.500.000</div>
                  </div>
                </div>
                <div className={calculateTaxStyles.section3}>
                  <div className={calculateTaxStyles.sectionTitle}>Jumlah Pajak:</div>
                  <div className={calculateTaxStyles.sectionDescription}>Rp3.000.000 + Rp28.500.000 + Rp12.500.000</div>
                  <div className={calculateTaxStyles.sectionDescriptionBold}>= Rp44.000.000</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={calculateTaxStyles.footer}>
          <span className={calculateTaxStyles.footerText}>
            {"Untuk informasi lebih lanjut mengenai pajak yang dikenakan untuk setiap kelas aset di Pluang, silakan merujuk ke "}
            <PageLink href="https://faq.pluang.com/s/article/Pajak-atas-masing-masing-aset-di-Pluang">FAQ.</PageLink>
            {" kami. "}
          </span>
        </div>
      </div>
    </div>
  );
}
