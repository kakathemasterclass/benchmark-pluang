import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DownloadWidget } from "../download-widget";
import { SiteFooter, type SeoSection } from "../site-footer";
import { SiteHeader, type HeaderTheme } from "../site-header";
import { DownloadDialogProvider } from "./download-dialog";
import "./page.css";

interface PageShellProps {
  theme: HeaderTheme;
  /** Akademi and promo pages come from a second source app with its own base type scale. */
  academy?: boolean;
  /** Leaves room for the fixed header on pages without a hero behind it. */
  spaced?: boolean;
  widget?: boolean;
  seo?: SeoSection[];
  className?: string;
  children: ReactNode;
}

export function PageShell({ theme, academy = false, spaced = false, widget = true, seo, className, children }: PageShellProps) {
  return (
    <DownloadDialogProvider>
      <SiteHeader theme={theme} language={!academy} />
      <main className={cn("pluang-page", (spaced || academy) && "pluang-page-spaced", className)} data-app={academy ? "academy" : undefined}>
        {children}
      </main>
      <SiteFooter seo={seo} academy={academy} />
      {widget && <DownloadWidget />}
    </DownloadDialogProvider>
  );
}
