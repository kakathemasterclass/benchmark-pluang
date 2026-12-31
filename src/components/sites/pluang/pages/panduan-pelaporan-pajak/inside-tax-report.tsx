"use client";

import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { useActiveStep } from "../../shared/use-active-step";
import tabSectionStyles from "../../shared/styles/tab-section.module.css";
import insideTaxReportStyles from "./inside-tax-report.module.css";
import reportStyles from "./report.module.css";

const TABS = [
  { tab: "Saham AS dan Options" },
  { tab: "Crypto dan Crypto Futures" },
  { tab: "Saham ID" },
  { tab: "Reksa Dana" },
  { tab: "Emas" },
];

const PANELS = [
  {
    image: "usStocksReportTaxBsc.webp",
    listItems: [
      { numberBadge: "1", text: "Ringkasan Total Laba / Rugi kamu pada tahun pajak yang bersangkutan." },
      { numberBadge: "2", text: "Total Laba / Rugi kamu dari Saham AS pada tahun pajak yang bersangkutan." },
      { numberBadge: "3", text: "Total Dividen Diterima kamu pada tahun pajak yang bersangkutan." },
      { numberBadge: "4", text: "Total Yield Diterima dari Yield Saldo USD pada tahun pajak yang bersangkutan." },
    ],
  },
  {
    image: "cryptoTaxReportBsc.webp",
    listItems: [
      { numberBadge: "1", text: "Ringkasan total transaksi Crypto kamu (jika ada) beserta PPN dan PPh." },
      { numberBadge: "2", text: "Detail transaksi Crypto kamu per bulan." },
      { numberBadge: "3", text: "Detail transaksi Crypto kamu per Aset Crypto." },
      { numberBadge: "4", text: "Ringkasan total Laba / Rugi kamu dari Crypto Futures pada tahun pajak yang bersangkutan." },
      { numberBadge: "5", text: "Total Laba / Rugi kamu dari Crypto Futures pada tahun pajak yang bersangkutan." },
    ],
  },
  {
    image: "IdssTaxReportTax.webp",
    listItems: [
      { numberBadge: "1", text: "Jumlah Saldo RDN kamu pada akhir tahun pajak. " },
      { numberBadge: "2", text: "Total Nilai Saham kamu pada akhir tahun pajak. " },
      { numberBadge: "3", text: "Total Penjualan Saham kamu pada tahun pajak yang bersangkutan." },
      { numberBadge: "4", text: "Total Dividen Diterima kamu pada tahun pajak yang bersangkutan." },
    ],
  },
  {
    image: "MutualFundsTaxReport.webp",
    listItems: [
      { numberBadge: "1", text: "Total Laba / Rugi dari Penjualan Reksa Dana kamu pada tahun pajak yang bersangkutan." },
      { numberBadge: "2", text: "Detail Total Laba / Rugi Terealisasi dari transaksi Reksa Dana Anda pada tahun pajak yang bersangkutan." },
    ],
  },
  {
    image: "goldReport.webp",
    listItems: [
      { numberBadge: "1", text: "Nilai Emas kamu di akhir tahun pajak." },
      { numberBadge: "2", text: "Realized profit & loss Emas dan total Reward IDR yang kamu terima selama tahun pajak." },
      { numberBadge: "3", text: "Detail Emas kamu di akhir tahun pajak." },
      { numberBadge: "4", text: "Total realized profit & loss Emas dan Reward IDR per bulan selama tahun pajak." },
    ],
  },
];

export function InsideTaxReport() {
  const [active, setActive] = useActiveStep(5);
  const panel = PANELS[active];
  return (
    <div className={insideTaxReportStyles.wrapper}>
      <div className={insideTaxReportStyles.heading}>Apa isi laporan pajak kamu dari Pluang?</div>
      <div className={insideTaxReportStyles.tabsContainer}>
        <div className={tabSectionStyles.tabsContainer}>
          <div className={tabSectionStyles.tabsWrapper}>
            {TABS.map((item, index) => (
              <button key={index} className={cn(tabSectionStyles.tab, active === index && tabSectionStyles.tabActive)} onClick={() => setActive(index)} type="button" aria-pressed={active === index}>{item.tab}</button>
            ))}
          </div>
        </div>
      </div>
      <div className={cn("body-container", insideTaxReportStyles.reportContainer)}>
        <div className={reportStyles.lightBlueWrapper}>
          <div className={reportStyles.centerAlign}>
            <PageImage file={panel.image} width={382} height={500} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
        </div>
        <div className={reportStyles.container}>
          <ul className={reportStyles.list}>
            {panel.listItems.map((item, index) => (
              <li key={index} className={reportStyles.listItem}>
                <div className={reportStyles.listItemContent}>
                  <div className={reportStyles.listItemWrapper}>
                    <span className={reportStyles.numberBadge}>{item.numberBadge}</span>
                    <span className={reportStyles.text}>{item.text}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
