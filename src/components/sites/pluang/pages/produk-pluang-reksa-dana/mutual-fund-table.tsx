import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { QrDownloadButton } from "../../shared/qr-download";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import mutualFundTableStyles from "./mutual-fund-table.module.css";

const TABLE_CELLS: { className?: string; tableCell: ReactNode }[] = [
  { tableCell: <span className={mutualFundTableStyles.caption}>Nama</span> },
  {
    className: mutualFundTableStyles.hideInTab,
    tableCell: <span className={mutualFundTableStyles.caption}>AUM</span>,
  },
  { tableCell: <span className={mutualFundTableStyles.caption}>Harga</span> },
  { tableCell: <span className={mutualFundTableStyles.caption}>Perubahan (1 Bulan)</span> },
  { tableCell: null },
];

const TABLE_ROWS = [
  { image: "batavia.svg", assetName: "Batavia Dana Kas Maxima", bodyText: "14,5119T", bodyText2: "Rp1.950,30", percentageText: "+0,40%" },
  { image: "bahana.svg", assetName: "Bahana Dana Likuid Kelas G", bodyText: "4,1426T", bodyText2: "Rp2.036,17", percentageText: "+0,38%" },
  { image: "bni.svg", assetName: "BNI-AM Dana Lancar Syariah", bodyText: "83,7447M", bodyText2: "Rp1.927,06", percentageText: "+0,22%" },
  {
    image: "bnp_paribas.svg",
    assetName: "BNP Paribas Rupiah Plus",
    bodyText: "495,89M",
    bodyText2: "Rp2.652,23",
    percentageText: "+0,26%",
  },
  { image: "uobam.svg", assetName: "UOBAM Dana Rupiah", bodyText: "107,3286M", bodyText2: "Rp1.255,86", percentageText: "+0,37%" },
  {
    image: "eastspring.svg",
    assetName: "Eastspring Syariah Money Market Khazanah Kelas A",
    bodyText: "59,63M",
    bodyText2: "Rp1.247,00",
    percentageText: "+0,30%",
  },
  {
    image: "pinnacle.svg",
    assetName: "Pinnacle Money Market Fund",
    bodyText: "1,0931T",
    bodyText2: "Rp1.725,93",
    percentageText: "+0,51%",
  },
  {
    image: "pinnacle.svg",
    assetName: "Pinnacle Sharia Money Market Fund",
    bodyText: "3,75M",
    bodyText2: "Rp1.400,29",
    percentageText: "+0,25%",
  },
  { image: "sucor.svg", assetName: "Sucorinvest Money Market Fund", bodyText: "8,55T", bodyText2: "Rp2.011,83", percentageText: "+0,21%" },
  {
    image: "sucor.svg",
    assetName: "Sucorinvest Sharia Money Market Fund",
    bodyText: "6,53T",
    bodyText2: "Rp1.513,95",
    percentageText: "+0,24%",
  },
];

const TABLE_ROWS_2 = [
  { image: "batavia.svg", mobileAssetName: "Batavia Dana Kas Maxima", bodyText: "Rp1.950,30", percentageText: "+0,40%" },
  { image: "bahana.svg", mobileAssetName: "Bahana Dana Likuid Kelas G", bodyText: "Rp2.036,17", percentageText: "+0,38%" },
  { image: "bni.svg", mobileAssetName: "BNI-AM Dana Lancar Syariah", bodyText: "Rp1.927,06", percentageText: "+0,22%" },
  { image: "bnp_paribas.svg", mobileAssetName: "BNP Paribas Rupiah Plus", bodyText: "Rp2.652,23", percentageText: "+0,26%" },
  { image: "uobam.svg", mobileAssetName: "UOBAM Dana Rupiah", bodyText: "Rp1.255,86", percentageText: "+0,37%" },
  {
    image: "eastspring.svg",
    mobileAssetName: "Eastspring Syariah Money Market Khazanah Kelas A",
    bodyText: "Rp1.247,00",
    percentageText: "+0,30%",
  },
  { image: "pinnacle.svg", mobileAssetName: "Pinnacle Money Market Fund", bodyText: "Rp1.725,93", percentageText: "+0,51%" },
  { image: "pinnacle.svg", mobileAssetName: "Pinnacle Sharia Money Market Fund", bodyText: "Rp1.400,29", percentageText: "+0,25%" },
  { image: "sucor.svg", mobileAssetName: "Sucorinvest Money Market Fund", bodyText: "Rp2.011,83", percentageText: "+0,21%" },
  { image: "sucor.svg", mobileAssetName: "Sucorinvest Sharia Money Market Fund", bodyText: "Rp1.513,95", percentageText: "+0,24%" },
];

export function MutualFundTable() {
  return (
    <div className="body-container">
      <div>
        <h2 className={mutualFundTableStyles.title}>Eksplor Reksa Dana</h2>
      </div>
      <div className={mutualFundTableStyles.desktopTableWrapper}>
        <table className={mutualFundTableStyles.table} aria-label="simple table">
          <thead className={mutualFundTableStyles.tableHead}>
            <tr className={mutualFundTableStyles.tableRow}>
              {TABLE_CELLS.map((item, index) => (
                <td key={index} className={cn(mutualFundTableStyles.tableCell, item.className)}>{item.tableCell}</td>
              ))}
            </tr>
          </thead>
          <tbody className={mutualFundTableStyles.tableBody}>
            {TABLE_ROWS.map((item, index) => (
              <tr key={index} className={mutualFundTableStyles.tableRow}>
                <td className={mutualFundTableStyles.tableCell}>
                  <div className={mutualFundTableStyles.assetInfo}>
                    <PageImage className={mutualFundTableStyles.assetIcon} file={item.image} width={36} height={36} alt="Ikon aset investasi - kripto, saham, emas" />
                    <span className={mutualFundTableStyles.assetName}>{item.assetName}</span>
                  </div>
                </td>
                <td className={cn(mutualFundTableStyles.tableCell, mutualFundTableStyles.hideInTab)}><span className={mutualFundTableStyles.bodyText}>{item.bodyText}</span></td>
                <td className={mutualFundTableStyles.tableCell}><span className={mutualFundTableStyles.bodyText}>{item.bodyText2}</span></td>
                <td className={mutualFundTableStyles.tableCell}>
                  <span className={mutualFundTableStyles.percentageText} style={{ color: "#1FC62A" }}>{item.percentageText}</span>
                </td>
                <td className={cn(mutualFundTableStyles.tableCell, mutualFundTableStyles.alignRight, mutualFundTableStyles.buttonCell)}>
                  <QrDownloadButton className={customButtonStyles.button}>Beli</QrDownloadButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={mutualFundTableStyles.mobileTableWrapper}>
        <table className={mutualFundTableStyles.table} aria-label="simple table">
          <thead className={mutualFundTableStyles.tableHead}>
            <tr className={mutualFundTableStyles.tableRow}>
              <td className={cn(mutualFundTableStyles.tableCell, mutualFundTableStyles.mobilePaddingLeft)}><span className={mutualFundTableStyles.caption}>Nama</span></td>
              <td className={cn(mutualFundTableStyles.tableCell, mutualFundTableStyles.alignRight, mutualFundTableStyles.mobilePaddingRight)}><span className={mutualFundTableStyles.caption}>Harga</span></td>
            </tr>
          </thead>
          <tbody className={mutualFundTableStyles.tableBody}>
            {TABLE_ROWS_2.map((item, index) => (
              <tr key={index} className={mutualFundTableStyles.tableRow}>
                <td className={cn(mutualFundTableStyles.tableCell, mutualFundTableStyles.mobilePaddingLeft)}>
                  <div className={mutualFundTableStyles.assetInfo}>
                    <PageImage className={mutualFundTableStyles.assetIcon} file={item.image} width={36} height={36} alt="Ikon aset investasi - kripto, saham, emas" />
                    <span className={mutualFundTableStyles.mobileAssetName}>{item.mobileAssetName}</span>
                  </div>
                </td>
                <td className={cn(mutualFundTableStyles.tableCell, mutualFundTableStyles.alignRight, mutualFundTableStyles.mobilePaddingRight)}>
                  <span className={mutualFundTableStyles.bodyText}>{item.bodyText}</span>
                  <span className={mutualFundTableStyles.percentageText} style={{ color: "#1FC62A" }}>{item.percentageText}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={mutualFundTableStyles.seeAllWrapper}>
        <PageLink className={mutualFundTableStyles.seeAllLink} href="/explore/indo-market/funds">
          <button className={customButtonStyles.button} type="button">Lihat Semua Aset</button>
        </PageLink>
      </div>
    </div>
  );
}
