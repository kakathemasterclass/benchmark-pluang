"use client";

import type { ComponentProps } from "react";
import { TRADE_URL } from "../links";

/** Buying and trading happen on Pluang's own web app. */
export function TradeButton(props: Omit<ComponentProps<"button">, "type" | "onClick">) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        window.open(TRADE_URL, "_blank", "noreferrer");
      }}
      {...props}
    />
  );
}
