"use client";

import { useRef, useState } from "react";
import { PageImage } from "../../shared/page-image";
import { useDismiss } from "../../shared/use-dismiss";
import { formatMinimum } from "./fund-format";
import type { Fund } from "./funds-data";
import { ArrowIcon } from "./icons";
import styles from "./select-option.module.css";

interface FundSelectProps {
  fund: Fund;
  options: Fund[];
  onSelect: (fund: Fund) => void;
  onRemove: () => void;
}

/** Fund picker at the top of a comparison column; the chosen fund can also be removed here. */
export function FundSelect({ fund, options, onSelect, onRemove }: FundSelectProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useDismiss(root, open, () => setOpen(false));

  return (
    <div ref={root} className={styles.dropdownContainer}>
      <div
        className={styles.dropdownToggle}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={`Ganti ${fund.name}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          setOpen(!open);
        }}
      >
        <div className={styles.fundInfo}>
          <PageImage className={styles.fundIcon} file={fund.icon} width={20} height={20} alt="" />
          <div className={styles.fundDetails}>
            <span className={styles.fundName}>{fund.name}</span>
            <span className={styles.fundPrice}>{formatMinimum(fund)}/unit</span>
          </div>
        </div>
        <div className={styles.dropdownIcon}><ArrowIcon style={{ display: "block", transform: open ? "rotate(180deg)" : undefined }} /></div>
      </div>
      {open && (
        <div className={styles.dropdownContent}>
          {options.map((option) => {
            const select = () => {
              onSelect(option);
              setOpen(false);
            };
            return (
              <div
                key={option.id}
                className={styles.customSelect}
                role="button"
                tabIndex={0}
                onClick={select}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && event.target === event.currentTarget) select();
                }}
              >
                <PageImage className={styles.optionIcon} file={option.icon} width={20} height={20} alt="" />
                <div className={styles.optionContent}>
                  <span>{option.name}</span>
                  {option.id === fund.id && (
                    <button
                      type="button"
                      className={styles.deleteButton}
                      aria-label={`Hapus ${fund.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        onRemove();
                      }}
                    >
                      <PageImage file="deleteIcon.webp" width={20} height={20} alt="" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
