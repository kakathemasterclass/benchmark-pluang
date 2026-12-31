import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import reportInvestmentStyles from "./report-investment.module.css";

export function ReportInvestment() {
  return (
    <div className={reportInvestmentStyles.sectionWrapper}>
      <div className={cn("body-container", reportInvestmentStyles.wrapper)}>
        <div className={reportInvestmentStyles.heading}>Cara melaporkan pendapatan investasi di formulir SPT</div>
        <div className={reportInvestmentStyles.subtitle}>Kamu bisa mengetahui cara melaporkan pendapatan investasi kamu dari Saham AS, Crypto, Reksa Dana, dan Emas di formulir SPT dengan mengklik tombol di bawah ini.</div>
        <div className={reportInvestmentStyles.buttonContainer}>
          <PageLink href="https://image-cdn.pluang.com/web/docs/TATA_CARA_PENGISIAN_FORM_SPT.pdf" target="_blank">
            <button className={customButtonStyles.button} type="button">Lihat Petunjuk Pengisian Formulir SPT</button>
          </PageLink>
        </div>
      </div>
    </div>
  );
}
