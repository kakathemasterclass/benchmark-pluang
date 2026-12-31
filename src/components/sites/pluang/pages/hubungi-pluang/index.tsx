import { PageShell } from "../../shared/page-shell";
import { ContactUs } from "./contact-us";
import { WebFooterBanner } from "./web-footer-banner";


export function HubungiPluangPage() {
  return (
    <PageShell theme="solid">
      <ContactUs />
      <WebFooterBanner />
    </PageShell>
  );
}
