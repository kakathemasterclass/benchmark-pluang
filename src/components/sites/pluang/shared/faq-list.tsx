"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "./page-image";
import styles from "./styles/faq-section.module.css";

export interface FaqItem {
  question: ReactNode;
  answer: ReactNode;
}

interface FaqListProps {
  items: FaqItem[];
  icon?: string;
  classNames?: Partial<Record<"wrapper" | "accordion" | "header" | "title" | "icon" | "content" | "details", string>>;
}

function FaqRow({ item, icon, classNames }: { item: FaqItem; icon: string; classNames: NonNullable<FaqListProps["classNames"]> }) {
  const [height, setHeight] = useState(0);
  const details = useRef<HTMLDivElement>(null);
  const id = useId();
  const open = height > 0;
  return (
    <div className={cn(styles.accordionWrapper, classNames.wrapper)}>
      <div className={cn(styles.accordion, classNames.accordion)}>
        <button
          type="button"
          className={cn(styles.accordionHeader, classNames.header)}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setHeight(open ? 0 : (details.current?.offsetHeight ?? 0))}
        >
          <div className={cn(styles.accordionTitle, classNames.title)}>{item.question}</div>
          <div className={cn(styles.accordionIcon, open && styles.expanded, classNames.icon)}>
            <PageImage file={icon} width={24} height={24} />
          </div>
        </button>
        <div
          id={id}
          className={cn(styles.accordionContent, open && styles.expanded, classNames.content)}
          style={{ height }}
          inert={!open}
        >
          <div ref={details} className={cn(styles.accordionDetails, classNames.details)}>
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Questions open and close independently, as on the source. */
export function FaqList({ items, icon = "chevronDownIcon.svg", classNames = {} }: FaqListProps) {
  return items.map((item, index) => <FaqRow key={index} item={item} icon={icon} classNames={classNames} />);
}
