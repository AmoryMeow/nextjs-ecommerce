"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

import styles from "./Modal.module.css";

type ModalProps = {
  /** Accessible name of the dialog, read by screen readers. */
  label: string;
  children: ReactNode;
};

/**
 * A modal for intercepted routes. Closing it goes back in history, so the URL
 * returns to the page underneath. Built on <dialog>: showModal() traps focus,
 * makes the page behind inert and closes on Escape.
 */
export function Modal({ label, children }: ModalProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      // Escape: let the router close the modal instead of the browser.
      onCancel={(event) => {
        event.preventDefault();
        router.back();
      }}
      // A click on the dimmed backdrop targets the <dialog> itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) router.back();
      }}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={() => router.back()}
        >
          ×
        </button>
        {children}
      </div>
    </dialog>
  );
}
