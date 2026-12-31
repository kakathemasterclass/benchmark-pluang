import { PageShell } from "../../shared/page-shell";
import { HeroBanner } from "./hero-banner";
import { SplitCard } from "./split-card";
import { AvailableMarket } from "./available-market";
import { Explore } from "./explore";
import { UsStockHoursMarket } from "./us-stock-hours-market";
import { Faq } from "./faq";
import styles from "./us-stock-hours-market.module.css";

export function Fitur24HourMarketPage() {
  return (
    <PageShell theme="dark">
      <div className={styles.backgroundWrapper}>
        <HeroBanner />
        <SplitCard />
        <AvailableMarket />
        <Explore />
        <UsStockHoursMarket />
        <Faq />
      </div>
    </PageShell>
  );
}
