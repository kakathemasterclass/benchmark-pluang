import { PageShell } from "../../shared/page-shell";
import { BlogTabHeader } from "./blog-tab-header";
import { WebGlossaryList } from "./web-glossary-list";


export function AkademiKamusPage() {
  return (
    <PageShell theme="solid" academy>
      <BlogTabHeader />
      <WebGlossaryList />
    </PageShell>
  );
}
