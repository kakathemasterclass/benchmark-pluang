"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useDismiss } from "./use-dismiss";

interface OptionListProps {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
  /** Closed-state content; receives whether the list is open. */
  trigger: (open: boolean) => ReactNode;
  className?: string;
  triggerClassName?: (open: boolean) => string;
  menuClassName?: string;
  optionClassName?: (selected: boolean) => string;
}

/** Dropdown in the source's markup, with keyboard support added. */
export function OptionList({ label, options, selected, onSelect, trigger, className, triggerClassName, menuClassName, optionClassName }: OptionListProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const close = () => setOpen(false);
  useDismiss(root, open, close);

  function pick(index: number) {
    onSelect(index);
    close();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(!open);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = selected + (event.key === "ArrowDown" ? 1 : -1);
      if (next >= 0 && next < options.length) onSelect(next);
    }
  }

  return (
    <div ref={root} className={className}>
      <div
        className={triggerClassName?.(open)}
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        tabIndex={0}
        onClick={() => setOpen(!open)}
        onKeyDown={onKeyDown}
      >
        {trigger(open)}
      </div>
      {open && (
        <div id={listId} className={menuClassName} role="listbox" aria-label={label}>
          {options.map((option, index) => (
            <div key={option} className={cn(optionClassName?.(index === selected))} role="option" aria-selected={index === selected} onClick={() => pick(index)}>
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
