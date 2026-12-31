import { PageShell } from "../../shared/page-shell";
import { TaxReportPage } from "./tax-report-page";
import { AllProduct } from "./all-product";
import { Yield } from "./yield";
import { CalculatingArticle } from "./calculating-article";
import { RequestTaxReport } from "./request-tax-report";
import { InsideTaxReport } from "./inside-tax-report";
import { ReportInvestment } from "./report-investment";
import { WebFooterBanner } from "./web-footer-banner";


export function PanduanPelaporanPajakPage() {
  return (
    <PageShell theme="overlay">
      <TaxReportPage />
      <AllProduct />
      <Yield />
      <CalculatingArticle />
      <RequestTaxReport />
      <InsideTaxReport />
      <ReportInvestment />
      <WebFooterBanner />
    </PageShell>
  );
}
