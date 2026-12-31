import { PageShell } from "../../shared/page-shell";
import { Fees } from "./fees";
import { Landing } from "./landing";
import { WebFooterBanner } from "./web-footer-banner";


export function BiayaPage() {
  return (
    <PageShell theme="overlay">
      <Fees />
      <Landing />
      <WebFooterBanner />
    </PageShell>
  );
}
