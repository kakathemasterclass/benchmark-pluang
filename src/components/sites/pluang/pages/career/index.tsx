import { PageShell } from "../../shared/page-shell";
import { CareerNavgation } from "./career-navgation";
import { CareerPageDetails } from "./career-page-details";


export function CareerPage() {
  return (
    <PageShell theme="solid">
      <CareerNavgation />
      <CareerPageDetails />
    </PageShell>
  );
}
