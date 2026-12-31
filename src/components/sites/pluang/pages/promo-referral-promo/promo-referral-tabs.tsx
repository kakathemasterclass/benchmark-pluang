import { cn } from "@/lib/utils";
import { PageLink } from "../../shared/page-link";
import linkStyles from "../../shared/styles/link.module.css";
import promoReferralTabsStyles from "./promo-referral-tabs.module.css";
import containerFullStyles from "./container-full.module.css";

export function PromoReferralTabs() {
  return (
    <div className={promoReferralTabsStyles.root}>
      <div className={containerFullStyles.root}>
        <div className={promoReferralTabsStyles.row}>
          <div className={promoReferralTabsStyles.tabsCol}>
            <div className={promoReferralTabsStyles.tabs}>
              <div className={promoReferralTabsStyles.scroller} style={{ marginBottom: 0 }}>
                <div className={promoReferralTabsStyles.list} role="tablist" aria-label="scrollable prevent tabs example">
                  <PageLink className={linkStyles.link} href="/promo-referral/promo">
                    <span className={cn(promoReferralTabsStyles.tab, promoReferralTabsStyles.tabActive)} role="tab" aria-selected={false}>
                      <p className={cn(promoReferralTabsStyles.label, promoReferralTabsStyles.labelActive)}>Promo</p>
                    </span>
                  </PageLink>
                  <PageLink className={linkStyles.link} href="/promo-referral/referral">
                    <span className={promoReferralTabsStyles.tab} role="tab" aria-selected={false}>
                      <p className={promoReferralTabsStyles.label}>Referral</p>
                    </span>
                  </PageLink>
                </div>
                <span className={promoReferralTabsStyles.indicator} style={{ left: 0, width: 0 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className={promoReferralTabsStyles.divider} />
    </div>
  );
}
