"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./modal.module.css";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}

/** Centred dialog on wide screens and a bottom sheet on phones, like the source's modals. */
export function Modal({ open, onClose, label, className, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={cn(styles.modal, className)}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <>
          <button type="button" className={styles.close} aria-label="Tutup" onClick={onClose}>
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.76" strokeLinecap="round" aria-hidden="true">
              <path d="M1.8 1.8l10.4 10.4M12.2 1.8L1.8 12.2" />
            </svg>
          </button>
          <div className={styles.content}>{children}</div>
        </>
      )}
    </dialog>
  );
}
