import { PageShell } from "../../shared/page-shell";
import { TrustSafetyPage } from "./trust-safety-page";
import { TrustSafetyNav } from "./trust-safety-nav";
import { LicensesPermits } from "./licenses-permits";
import { TrustPartners } from "./trust-partners";
import { TransactionsCustodianPartners } from "./transactions-custodian-partners";
import { InsuranceTrustSafety } from "./insurance-trust-safety";
import { DataProdaction } from "./data-prodaction";
import { WebFooterBanner } from "./web-footer-banner";


export function KeamananPage() {
  return (
    <PageShell theme="overlay">
      <TrustSafetyPage />
      <TrustSafetyNav />
      <LicensesPermits />
      <TrustPartners />
      <TransactionsCustodianPartners />
      <InsuranceTrustSafety />
      <DataProdaction />
      <WebFooterBanner />
    </PageShell>
  );
}
