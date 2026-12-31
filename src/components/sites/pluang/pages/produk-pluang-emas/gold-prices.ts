import history from "./gold-history.json";

export interface PricePoint {
  /** Milliseconds, UTC. */
  time: number;
  price: number;
}

/** Snapshot of Pluang's gold prices per gram (halfway between buying and selling), oldest first. */
const PRICES: PricePoint[] = history.prices.map(([date, price]) => ({ time: Date.parse(String(date)), price: Number(price) }));

/** What Pluang charges for one gram. */
export const GOLD_SELL_PRICE = history.sellPrice;

export const RANGES = ["24H", "1W", "1M", "3M", "YTD", "1Y", "5Y"] as const;
export type Range = (typeof RANGES)[number];

/** Ranges count back from the moment of the snapshot, not from today. */
function rangeStart(range: Range) {
  const start = new Date(history.updatedAt);
  if (range === "24H") start.setUTCDate(start.getUTCDate() - 1);
  if (range === "1W") start.setUTCDate(start.getUTCDate() - 7);
  if (range === "1M") start.setUTCMonth(start.getUTCMonth() - 1);
  if (range === "3M") start.setUTCMonth(start.getUTCMonth() - 3);
  if (range === "1Y") start.setUTCFullYear(start.getUTCFullYear() - 1);
  if (range === "5Y") start.setUTCFullYear(start.getUTCFullYear() - 5);
  if (range === "YTD") {
    start.setUTCMonth(0, 1);
    start.setUTCHours(0, 0, 0, 0);
  }
  return start.getTime();
}

export function pricesIn(range: Range) {
  const start = rangeStart(range);
  return PRICES.filter((point) => point.time >= start);
}

const rupiah = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

export const formatRupiah = (value: number) => `Rp${rupiah.format(value)}`;

/** "+Rp1.302.240 (+152,69%)" */
export function formatChange(from: number, to: number) {
  const change = to - from;
  const sign = change > 0 ? "+" : change < 0 ? "-" : "";
  return `${sign}${formatRupiah(Math.abs(change))} (${sign}${percent.format(Math.abs(change / from) * 100)}%)`;
}
