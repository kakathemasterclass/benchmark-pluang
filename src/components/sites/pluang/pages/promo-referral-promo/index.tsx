import { PageShell } from "../../shared/page-shell";
import { PromoReferralTabs } from "./promo-referral-tabs";
import { PromoList } from "./promo-list";

export function PromoReferralPromoPage() {
  return (
    <PageShell theme="solid" academy>
      <PromoReferralTabs />
      <PromoList />
    </PageShell>
  );
}
