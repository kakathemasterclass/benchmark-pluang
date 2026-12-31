import type { GlossaryTerm } from "./glossary-data";
import styles from "./styles/glossary-web-card.module.css";

export function GlossaryCard({ term }: { term: GlossaryTerm }) {
  return (
    <div className={styles.container}>
      <div className={styles.cardContent}>
        <span className={styles.title}>{term.title}</span>
        <span className={styles.description}>{term.description}</span>
      </div>
    </div>
  );
}
