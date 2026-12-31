import type { ComponentProps, CSSProperties } from "react";

export const PAGE_ASSETS = "/sites/pluang/pages";

interface PageImageProps extends Omit<ComponentProps<"img">, "src"> {
  /** File name inside public/sites/pluang/pages. */
  file: string;
  /** The source sets object-fit inline on most images; "none" leaves it to the stylesheet. */
  fit?: "contain" | "none";
}

/**
 * Plain <img>: the source relies on the width/height attributes as sizing hints,
 * and on images without them, which next/image does not allow.
 */
export function PageImage({ file, fit = "contain", alt = "", style, loading = "lazy", ...rest }: PageImageProps) {
  const fitStyle: CSSProperties | undefined = fit === "contain" ? { objectFit: "contain", ...style } : style;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${PAGE_ASSETS}/${file}`} alt={alt} loading={loading} draggable={false} style={fitStyle} {...rest} />
  );
}
