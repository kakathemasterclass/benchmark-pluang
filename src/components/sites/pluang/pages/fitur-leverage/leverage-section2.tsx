import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./leverage.module.css";

const PADDING_HIDES = [
  { div: "Modal Awal", div2: "50% dari total eksposur", div3: "25% dari total eksposur" },
  {
    div: "Posisi",
    div2: "Posisi bisa tetap terbuka setelah pasar ditutup",
    div3: "Posisi harus dijual sebelum pasar tutup, atau Pluang otomatis menjualnya 30 menit sebelum pasar ditutup",
  },
];

const LIS = [
  { li: "Biaya transaksi (0,30% untuk pengguna reguler, 0,20% untuk Pluang Plus) " },
  {
    li: "Biaya Leverage Harian (untuk posisi yang terbuka setelah pasar ditutup) (0,025% per hari untuk pengguna reguler, 0,017%untuk Pluang Plus)",
  },
  { li: "Kamu bisa menikmati biaya trading Leverage Harian 0% hingga $30 selama 30 hari sejak transaksi Leverage pertama kamu!" },
];

const HIDE_MOBILES = [
  { div: "Modal Awal", div2: "50% dari total eksposur", div3: "25% dari total eksposur" },
  {
    div: "Posisi",
    div2: "Posisi bisa tetap terbuka setelah pasar ditutup",
    div3: "Posisi harus dijual sebelum pasar tutup, atau Pluang otomatis menjualnya 30 menit sebelum pasar ditutup",
  },
];

const LIS_2 = [
  { li: "Biaya transaksi (0,30% untuk pengguna reguler, 0,20% untuk Pluang Plus) " },
  {
    li: "Biaya Leverage Harian (untuk posisi yang terbuka setelah pasar ditutup) (0,025% per hari untuk pengguna reguler, 0,017%untuk Pluang Plus)",
  },
  { li: "Kamu bisa menikmati biaya trading Leverage Harian 0% hingga $30 selama 30 hari sejak transaksi Leverage pertama kamu!" },
];

export function LeverageSection2() {
  return (
    <div className={styles.differencesContainer}>
      <div className={cn("title-4", styles.tableTitle)}>Perbedaan antara 2x dan 4x Leverage</div>
      <div className={styles.tableContainer}>
        <table>
          <thead>
            <tr>
              <th />
              <th>
                <div className="title-4">2x</div>
                <div className={cn("subtitle-2", styles.tableSubHead)}>Leverage</div>
              </th>
              <th className={styles.hideMobile}>
                <div className="title-4">4x</div>
                <div className={cn("subtitle-2", styles.tableSubHead)}>Leverage (Day Trade)</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {PADDING_HIDES.map((item, index) => (
              <tr key={index}>
                <td>
                  <div className="subtitle-2 font-bold">{item.div}</div>
                </td>
                <td className={styles.paddingHide}>
                  <div>{item.div2}</div>
                </td>
                <td className={styles.hideMobile}>
                  <div>{item.div3}</div>
                </td>
              </tr>
            ))}
            <tr>
              <td>
                <div className="subtitle-2 font-bold">Biaya</div>
                <PageLink className={cn("caption-text", styles.learnMore)} href="/biaya">
                  Pelajari lebih lanjut
                  <PageImage file="featureArrowRight.webp" width={20} height={20} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </PageLink>
              </td>
              <td className={styles.paddingHide}>
                <ul>
                  {LIS.map((item, index) => (
                    <li key={index}>{item.li}</li>
                  ))}
                </ul>
              </td>
              <td className={styles.hideMobile}>
                <div>Biaya transaksi (0,30% untuk pengguna reguler, 0,20% untuk Pluang Plus)</div>
              </td>
            </tr>
          </tbody>
        </table>
        <table className={styles.hideDesktop}>
          <thead>
            <tr>
              <th />
              <th className={styles.hideMobile}>
                <div className="title-4">2x</div>
                <div className={cn("subtitle-2", styles.tableSubHead)}>Leverage</div>
              </th>
              <th className={styles.paddingHide}>
                <div className="title-4">4x</div>
                <div className={cn("subtitle-2", styles.tableSubHead)}>Leverage (Day Trade)</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {HIDE_MOBILES.map((item, index) => (
              <tr key={index}>
                <td>
                  <div className="subtitle-2 font-bold">{item.div}</div>
                </td>
                <td className={styles.hideMobile}>
                  <div>{item.div2}</div>
                </td>
                <td className={styles.paddingHide}>
                  <div>{item.div3}</div>
                </td>
              </tr>
            ))}
            <tr>
              <td>
                <div className="subtitle-2 font-bold">Biaya</div>
                <PageLink className={cn("caption-text", styles.learnMore)} href="/biaya">
                  Pelajari lebih lanjut
                  <PageImage file="featureArrowRight.webp" width={20} height={20} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </PageLink>
              </td>
              <td className={styles.hideMobile}>
                <ul>
                  {LIS_2.map((item, index) => (
                    <li key={index}>{item.li}</li>
                  ))}
                </ul>
              </td>
              <td className={styles.paddingHide}>
                <div>Biaya transaksi (0,30% untuk pengguna reguler, 0,20% untuk Pluang Plus)</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
