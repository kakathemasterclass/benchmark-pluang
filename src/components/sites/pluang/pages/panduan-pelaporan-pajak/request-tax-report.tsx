"use client";

import { cn } from "@/lib/utils";
import { DownloadButton } from "../../shared/download-button";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import downloadButtonModalStyles from "../../shared/styles/download-button-modal.module.css";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import requestTaxReportStyles from "./request-tax-report.module.css";
import tabSectionStyles from "../../shared/styles/tab-section.module.css";
import mobileAppStyles from "./mobile-app.module.css";

const TABS = [
  { tab: "Aplikasi Mobile" },
  { tab: "Pluang Web Trading" },
  { tab: "Permintaan Email" },
];

const GRID_ITEMS = [
  { badge: "1", description: "Buka Halaman Akun kamu, lalu ketuk “Tax Reports” atau “Laporan Pajak“.", image: "accountFrameID.webp" },
  { badge: "2", description: "Pilih “Tahun Pajak“ dan “Kelas Aset“ spesifik, lalu ketuk “Kirim ke Email“.", image: "reportFrameID.webp" },
  { badge: "3", description: "Laporan pajak kamu akan dikirimkan ke email kamu yang terdaftar.", image: "taxReportFrameID.webp" },
];

const DIVS = [
  { span: "1", span2: "Klik “Laporan” atau “Laporan” dari menu dropdown “Akun” di top bar.", image: "reportsImageID.webp" },
  { span: "2", span2: "Pilih “Tahun Pajak” dan “Kelas Aset” yang spesifik untuk membuat laporan pajak.", image: "taxReportImageID.webp" },
  {
    span: "3",
    span2: "Klik “Kirim Laporan Pajak” di pojok kanan bawah untuk mengirimkan laporan ke email kamu.",
    image: "sendFullTaxReportImageID.webp",
  },
  { span: "4", span2: "We will send the full tax report in PDF format to your email.", image: "sendReportEmailImageID.webp" },
];

const LIS = [
  { li: "Nama terdaftar:" },
  { li: "Alamat email terdaftar:" },
  { li: "Nomor telepon terdaftar:" },
  { li: "Periode transaksi:" },
  { li: "Tujuan permintaan:" },
];

const PANELS = [
  {
    wrapperContent: <><div className={mobileAppStyles.appSection}>
              <div className={mobileAppStyles.container}>
                {GRID_ITEMS.map((item, index) => (
                  <div key={index} className={mobileAppStyles.gridItem}>
                    <div className={mobileAppStyles.itemContent}>
                      <span className={mobileAppStyles.badge}>{item.badge}</span>
                      <span className={mobileAppStyles.description}>{item.description}</span>
                      <div className={mobileAppStyles.imageWrapper}>
                        <PageImage file={item.image} width={215} height={300} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div><div className={requestTaxReportStyles.downloadContainer}>
              <div className={requestTaxReportStyles.downloadWrapper}>
                <div className={requestTaxReportStyles.downloadButtonTax}>
                  <div>
                    <div className={downloadButtonModalStyles.linkWrapperContainer}>
                      <PageLink className={downloadButtonModalStyles.downloadButtonMobileLink} href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank">
                        <DownloadButton className={cn(customButtonStyles.button, downloadButtonModalStyles.outlineBtn)}>Download</DownloadButton>
                      </PageLink>
                      <DownloadButton className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined, downloadButtonModalStyles.downloadButtonDesktop)}>Minta Laporan Pajak</DownloadButton>
                    </div>
                  </div>
                </div>
              </div>
            </div></>,
  },
  {
    wrapperContent: (
            <div>
              <div>
                {DIVS.map((item, index) => (
                  <div key={index}>
                    <div>
                      <span>{item.span}</span>
                      <span>{item.span2}</span>
                      <div>
                        <PageImage file={item.image} width={484} height={288} alt="Ilustrasi platform Pluang - investasi kripto, saham, dan emas" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ),
  },
  {
    wrapperContent: <><div>
              <div>
                <div>
                  <div>
                    <PageImage file="SendEmailIcon.webp" width={160} height={160} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div>
                    <div>
                      <span>1</span>
                      <span>
                        {"Mengirimkan permintaan resmi melalui email kepada "}
                        <PageLink href="mailto:tanya@pluang.com">tanya@pluang.com</PageLink>
                        {"  dengan rincian sebagai berikut:"}
                      </span>
                    </div>
                  </div>
                  <div>
                    <ul>
                      {LIS.map((item, index) => (
                        <li key={index}>{item.li}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div>
                  <PageImage file="blueArrowRight.webp" width={32} height={32} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
                <div>
                  <div>
                    <PageImage file="daysIcon.webp" width={160} height={160} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div>
                    <div>
                      <span>2</span>
                      <span>Tim Customer Experience Pluang akan mengirimkan rekap riwayat transaksi (dalam format PDF dan Excel) kepada pengguna dalam waktu 7 hari kerja.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div><div>Rekap riwayat transaksi berisi catatan detail mengenai riwayat transaksi terkait aset pengguna, termasuk pernyataan portofolio yang mencakup transaksi dan kepemilikan pengguna selama periode 1 tahun terakhir.</div></>,
  },
];

export function RequestTaxReport() {
  const [active, setActive] = useActiveStep(3);
  const panel = PANELS[active];
  return (
    <div className={requestTaxReportStyles.sectionWrapper}>
      <div className={cn("body-container", requestTaxReportStyles.container)}>
        <div className={requestTaxReportStyles.title}>Cara meminta laporan pajak dari Pluang</div>
        <div className={requestTaxReportStyles.subtitle}>Kamu bisa meminta laporan pajak berdasarkan riwayat transaksi kamu untuk tahun pajak yang bersangkutan dengan mengikuti petunjuk di bawah ini:</div>
      </div>
      <div className={requestTaxReportStyles.tabsWrapper}>
        <div className={tabSectionStyles.tabsContainer}>
          <div className={tabSectionStyles.tabsWrapper}>
            {TABS.map((item, index) => (
              <button key={index} className={cn(tabSectionStyles.tab, active === index && tabSectionStyles.tabActive)} onClick={() => setActive(index)} type="button" aria-pressed={active === index}>{item.tab}</button>
            ))}
          </div>
        </div>
      </div>
      <div className={cn("body-container", requestTaxReportStyles.wrapperContent)}>{panel.wrapperContent}</div>
    </div>
  );
}
