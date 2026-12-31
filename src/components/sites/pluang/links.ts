/** Pages outside this clone stay on the original site. */
export const SOURCE_ORIGIN = "https://pluang.com";

export const APP_URL = "https://go.onelink.me/jTjO/PluangxWeb";
export const TRADE_URL = "https://trade.pluang.com/login";

export function sourceUrl(path: string): string {
  return path.startsWith("/") ? `${SOURCE_ORIGIN}${path}` : path;
}

/** Shared so the mobile download sheet can hide while the footer is visible. */
export const FOOTER_ID = "site-footer";
