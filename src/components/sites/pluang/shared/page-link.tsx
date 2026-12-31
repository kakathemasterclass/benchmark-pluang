import type { ComponentProps } from "react";
import Link from "next/link";
import { isLocalPath, sourceUrl } from "../links";

interface PageLinkProps extends Omit<ComponentProps<"a">, "href" | "ref"> {
  href: string;
}

/** Client-side navigation for pages in this app; a plain link to the original site for the rest. */
export function PageLink({ href, target, children, ...rest }: PageLinkProps) {
  if (isLocalPath(href)) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  const opensTab = target?.replace(/^_/, "") === "blank";
  return (
    <a href={sourceUrl(href)} target={opensTab ? "_blank" : target} rel={opensTab ? "noreferrer" : undefined} {...rest}>
      {children}
    </a>
  );
}
