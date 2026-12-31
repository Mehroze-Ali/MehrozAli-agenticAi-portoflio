"use client";

import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useRef } from "react";

type Props = {
  className: string;
  label: string;
  onClose: () => void;
  /** time for the leaving animation, in ms */
  leave?: number;
  children: ReactNode;
};

/** For buttons inside a dialog: closes it the same way Escape does. */
export const closeDialog = (e: { currentTarget: Element }) => {
  e.currentTarget.closest("dialog")?.dispatchEvent(new Event("cancel", { cancelable: true }));
};

/** A modal that is open while mounted. Escape, closeDialog and a click outside all close it, and focus returns to the opener. */
export default function Dialog({ className, label, onClose, leave = 0, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const done = useRef(onClose);
  useEffect(() => { done.current = onClose; });

  useEffect(() => {
    const el = ref.current, opener = document.activeElement, root = document.documentElement;
    // the page keeps its width while its scrollbar is hidden
    root.style.setProperty("--bar", innerWidth - root.clientWidth + "px");
    if (el && !el.open) el.showModal();
    el?.focus();
    return () => {
      root.style.removeProperty("--bar");
      el?.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  const close = useCallback(() => {
    const el = ref.current;
    if (!el || el.classList.contains("closing")) return;
    if (!leave || matchMedia("(prefers-reduced-motion: reduce)").matches) return done.current();
    el.classList.add("closing");
    setTimeout(() => done.current(), leave);
  }, [leave]);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>("a[href],button,iframe,[tabindex='0']")].filter(q => q.tabIndex >= 0 && q.getClientRects().length);
    const first = all[0], last = all[all.length - 1], at = document.activeElement;
    if (e.shiftKey ? at === first || at === e.currentTarget : at === last) {
      e.preventDefault();
      (e.shiftKey ? last : first)?.focus();
    }
  };

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-label={label}
      className={className}
      onKeyDown={onKeyDown}
      onCancel={e => { if (e.target === e.currentTarget) { e.preventDefault(); close(); } }}
      onClick={e => { if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.outside !== undefined) close(); }}
    >
      {children}
    </dialog>
  );
}
