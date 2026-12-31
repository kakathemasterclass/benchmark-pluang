import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { MobileIcon } from "../../shared/page-icons";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import favoriteCryptoAssetsStyles from "./favorite-crypto-assets.module.css";

const ASSETS_TABLE_ROWS = [
  { image: "eth_v1.svg", alt: "Ethereum", assetSymbol: "ETH", cellMetric: "1.19%", cellPluangApr: "2%" },
  { image: "sol_v1.svg", alt: "Solana", assetSymbol: "SOL", cellMetric: "2.22%", cellPluangApr: "4.5%" },
  { image: "atom_v1.svg", alt: "Cosmos", assetSymbol: "ATOM", cellMetric: "6.98%", cellPluangApr: "11.34%" },
];

const ASSET_CARDS = [
  { image: "eth_v1.svg", alt: "Ethereum", assetSymbol: "ETH", metricValue: "1.19%", metricValueHighlight: "2%" },
  { image: "sol_v1.svg", alt: "Solana", assetSymbol: "SOL", metricValue: "2.22%", metricValueHighlight: "4.5%" },
  { image: "atom_v1.svg", alt: "Cosmos", assetSymbol: "ATOM", metricValue: "6.98%", metricValueHighlight: "11.34%" },
];

export function FavoriteCryptoAssets() {
  return (
    <div className={favoriteCryptoAssetsStyles.ellipseBottomBg}>
      <div className="body-container">
        <div className={favoriteCryptoAssetsStyles.title}>Stake aset crypto favoritmu dan raih reward tanpa batas</div>
        <div className={favoriteCryptoAssetsStyles.assetsTableDesktop} role="table" aria-label="Stake aset crypto favoritmu dan raih reward tanpa batas">
          <div className={favoriteCryptoAssetsStyles.assetsTableHeader} role="rowgroup">
            <div className={favoriteCryptoAssetsStyles.assetsTableRow} role="row">
              <div className={favoriteCryptoAssetsStyles.cellName} role="columnheader">Nama Asset</div>
              <div className={favoriteCryptoAssetsStyles.cellMetric} role="columnheader">APR Reguler</div>
              <div className={cn(favoriteCryptoAssetsStyles.cellMetric, favoriteCryptoAssetsStyles.cellPluangAprHeader)} role="columnheader">APR Pluang+</div>
              <div className={favoriteCryptoAssetsStyles.cellActionSpacer} aria-hidden={true} />
            </div>
          </div>
          <div className={favoriteCryptoAssetsStyles.assetsTableBody} role="rowgroup">
            {ASSETS_TABLE_ROWS.map((item, index) => (
              <div key={index} className={favoriteCryptoAssetsStyles.assetsTableRow} role="row">
                <div className={favoriteCryptoAssetsStyles.cellName} role="cell">
                  <PageImage file={item.image} width={40} height={40} alt={item.alt} />
                  <div className={favoriteCryptoAssetsStyles.assetInfo}>
                    <span className={favoriteCryptoAssetsStyles.assetSymbol}>{item.assetSymbol}</span>
                    <span className={favoriteCryptoAssetsStyles.assetName}>{item.alt}</span>
                  </div>
                </div>
                <div className={favoriteCryptoAssetsStyles.cellMetric} role="cell">{item.cellMetric}</div>
                <div className={cn(favoriteCryptoAssetsStyles.cellMetric, favoriteCryptoAssetsStyles.cellPluangApr)} role="cell">{item.cellPluangApr}</div>
                <div className={favoriteCryptoAssetsStyles.cellAction} role="cell">
                  <div className={downloadButtonModalStyles.container}>
                    <div className={downloadButtonModalStyles.linkWrapper}>
                      <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://pluang.onelink.me/jTjO/r3u1o2m4" target="_blank">
                        <button className={cn(customButtonStyles.button, downloadButtonModalStyles.downloadButtonMobile)} type="button">Stake Sekarang</button>
                      </PageLink>
                      <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Stake Sekarang</DownloadButton>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={favoriteCryptoAssetsStyles.assetsListMobile} aria-label="Stake aset crypto favoritmu dan raih reward tanpa batas">
          {ASSET_CARDS.map((item, index) => (
            <div key={index} className={favoriteCryptoAssetsStyles.assetCard}>
              <div className={favoriteCryptoAssetsStyles.assetCardTop}>
                <div className={favoriteCryptoAssetsStyles.assetCardIdentity}>
                  <PageImage file={item.image} width={24} height={24} alt={item.alt} />
                  <div className={favoriteCryptoAssetsStyles.assetInfo}>
                    <span className={favoriteCryptoAssetsStyles.assetSymbol}>{item.assetSymbol}</span>
                    <span className={favoriteCryptoAssetsStyles.assetName}>{item.alt}</span>
                  </div>
                </div>
                <div className={favoriteCryptoAssetsStyles.cellAction}>
                  <div className={downloadButtonModalStyles.container}>
                    <div className={downloadButtonModalStyles.linkWrapper}>
                      <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://pluang.onelink.me/jTjO/r3u1o2m4" target="_blank">
                        <button className={cn(customButtonStyles.button, downloadButtonModalStyles.downloadButtonMobile)} type="button">Stake Sekarang<MobileIcon style={{ display: "block" }} /></button>
                      </PageLink>
                      <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Stake Sekarang<MobileIcon style={{ display: "block" }} /></DownloadButton>
                    </div>
                  </div>
                </div>
              </div>
              <div className={favoriteCryptoAssetsStyles.metricRow}>
                <span className={favoriteCryptoAssetsStyles.metricLabel}>APR Reguler</span>
                <span className={favoriteCryptoAssetsStyles.metricValue}>{item.metricValue}</span>
              </div>
              <div className={favoriteCryptoAssetsStyles.metricRow}>
                <span className={favoriteCryptoAssetsStyles.metricLabelHighlight}>APR Pluang+</span>
                <span className={favoriteCryptoAssetsStyles.metricValueHighlight}>{item.metricValueHighlight}</span>
              </div>
            </div>
          ))}
        </div>
        <div className={favoriteCryptoAssetsStyles.tableFooter}>
          {"Nikmati APR lebih tinggi jika kamu pengguna Pluang+! "}
          <PageLink className={favoriteCryptoAssetsStyles.footerLink} href="/pluang-plus">Pelajari Pluang+</PageLink>
        </div>
      </div>
    </div>
  );
}
