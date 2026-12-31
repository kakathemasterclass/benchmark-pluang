import { cn } from "@/lib/utils";
import styles from "./marquee.module.css";

/** Loops sideways on small screens and becomes a static row from 900px. */
export function LogoMarquee({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        <div className={cn(styles.copy, className)}>{children}</div>
        <div className={cn(styles.copy, styles.clone, className)} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
