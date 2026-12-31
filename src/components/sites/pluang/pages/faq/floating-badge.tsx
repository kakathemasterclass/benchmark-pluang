import { cn } from "@/lib/utils";
import { ChatSupportLink } from "../../shared/chat-support-link";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import styles from "../../shared/styles/floating-badge.module.css";

export function FloatingBadge() {
  return (
    <div className={styles.badgeContainer}>
      <ChatSupportLink size={20} className={cn(customButtonStyles.button, styles.badgeBtn)} />
    </div>
  );
}
