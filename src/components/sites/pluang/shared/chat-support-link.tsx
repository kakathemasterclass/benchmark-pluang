import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { SOURCE_ORIGIN } from "../links";
import { Glyph2Icon } from "./page-icons";
import styles from "./styles/chat-support-label.module.css";

/** Live chat needs Pluang's support system, so every chat control opens the original help page. */
export function ChatLink(props: Omit<ComponentProps<"a">, "href" | "target" | "rel">) {
  return <a href={`${SOURCE_ORIGIN}/help`} target="_blank" rel="noreferrer" {...props} />;
}

export function ChatSupportLabel({ size }: { size: number }) {
  return (
    <>
      <span className={styles.icon} aria-hidden>
        <div style={{ width: size, height: size }}><Glyph2Icon style={{ display: "block" }} /></div>
        <span className={styles.dot} />
      </span>
      <span>Chat Bantuan</span>
    </>
  );
}

export function ChatSupportLink({ size, className }: { size: number; className?: string }) {
  return (
    <ChatLink className={cn(className)}>
      <ChatSupportLabel size={size} />
    </ChatLink>
  );
}
