import { PageShell } from "../../shared/page-shell";
import { BlogTabHeader } from "./blog-tab-header";
import { Academy } from "./academy";


export function AkademiPelajariPage() {
  return (
    <PageShell theme="solid" academy>
      <BlogTabHeader />
      <Academy />
    </PageShell>
  );
}
