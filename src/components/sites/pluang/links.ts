import { CLONED_ROUTES } from "./cloned-routes";

/** Pages outside this clone stay on the original site. */
export const SOURCE_ORIGIN = "https://pluang.com";

export const APP_URL = "https://go.onelink.me/jTjO/PluangxWeb";
export const TRADE_URL = "https://trade.pluang.com/login";

/** True when the path is one of the pages in this app. Query strings are states we do not have. */
export function isLocalPath(path: string): boolean {
  if (path.startsWith("#")) return true;
  if (!path.startsWith("/") || path.includes("?")) return false;
  const pathname = path.split("#")[0].replace(/\/$/, "") || "/";
  return CLONED_ROUTES.has(pathname);
}

export function sourceUrl(path: string): string {
  if (isLocalPath(path)) return path;
  return path.startsWith("/") ? `${SOURCE_ORIGIN}${path}` : path;
}

/** Shared so the mobile download sheet can hide while the footer is visible. */
export const FOOTER_ID = "site-footer";
