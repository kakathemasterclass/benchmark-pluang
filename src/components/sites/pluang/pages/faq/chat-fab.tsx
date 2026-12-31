import { ChatLink } from "../../shared/chat-support-link";
import { PageImage } from "../../shared/page-image";
import styles from "./chat-fab.module.css";

export function ChatFab() {
  return (
    <ChatLink className={styles.chatFab} aria-label="Buka chat">
      <PageImage className={styles.chatFabImage} file="chat_floating_btn.webp" width="100%" height="100%" />
    </ChatLink>
  );
}
