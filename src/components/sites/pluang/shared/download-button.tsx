"use client";

import type { ComponentProps } from "react";
import { useOpenDownload } from "./download-dialog";

export function DownloadButton(props: Omit<ComponentProps<"button">, "type" | "onClick">) {
  const open = useOpenDownload();
  return <button type="button" onClick={open} {...props} />;
}
