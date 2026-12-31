import { FUNDS, type Fund } from "./funds-data";

const number = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat("en", { maximumSignificantDigits: 4, notation: "compact" });

const fundNamed = (name: string) => FUNDS.find((fund) => fund.name === name) ?? FUNDS[0];

/** The funds the comparison starts with; the third stays hidden until it is added. */
export const DEFAULT_FUNDS = ["Syailendra Dana Kas", "BNI-AM Makara Investasi", "BNI-AM UGM Progressive Balanced"].map(fundNamed);

export const formatPercent = (value: number) => `${number.format(value)}%`;
export const formatMinimum = (fund: Fund) => `${fund.currency === "IDR" ? "Rp" : "$"}${number.format(fund.minInvestment)}`;
export const formatAum = (fund: Fund) => `${fund.currency === "IDR" ? "" : "$ "}${compact.format(fund.aum)}`;
