"use client";

import { useEffect, useRef } from "react";
import { MenuIcon, CloseIcon } from "./ui-icons";

export function MobileMenu({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const panel = menu.current!;
    const summary = panel.querySelector("summary")!;
    function dismiss(event: Event) {
      if (panel.open && !panel.contains(event.target as Node)) panel.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && panel.open) {
        panel.open = false;
        summary.focus({ preventScroll: true });
      }
    }
    function navigate(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a")) panel.open = false;
    }
    panel.addEventListener("click", navigate);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      panel.removeEventListener("click", navigate);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details ref={menu} className="mobile-menu">
      <summary aria-label="Navigation menu"><MenuIcon /><CloseIcon /></summary>
      {children}
    </details>
  );
}
