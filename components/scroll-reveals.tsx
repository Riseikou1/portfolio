"use client";

import { useEffect } from "react";

const revealSelector = "[data-reveal]";

export function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const item = target as HTMLElement;
        if (isIntersecting && item.dataset.reveal === "waiting") {
          item.dataset.reveal = "shown";
          observer.unobserve(item);
        }
      }
    }, { rootMargin: "0px 0px -12px 0px" });

    function revealWithin(container: Element | null) {
      if (!container) return;
      for (const item of items) {
        if (container.contains(item)) {
          item.dataset.reveal = "immediate";
          observer.unobserve(item);
        }
      }
    }

    function onHashChange() {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.matches("[data-reveal-scope]")) revealWithin(target);
    }

    function onFocus(event: FocusEvent) {
      if (event.target instanceof Element) {
        revealWithin(event.target.closest("[data-reveal-scope]"));
      }
    }

    function onAnchorClick(event: MouseEvent) {
      const anchor = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const target = anchor && document.getElementById(anchor.hash.slice(1));
      if (target && target.matches("[data-reveal-scope]")) revealWithin(target);
    }

    onHashChange();
    for (const item of items) {
      if (item.dataset.reveal === "immediate") continue;

      const bounds = item.getBoundingClientRect();
      const entersInFrame = item.hasAttribute("data-reveal-entrance") && bounds.bottom > window.innerHeight;
      // Fully visible content stays still through hydration.
      if (bounds.top >= window.innerHeight || entersInFrame) {
        item.dataset.reveal = "waiting";
        observer.observe(item);
      }
    }

    document.addEventListener("focusin", onFocus);
    document.addEventListener("click", onAnchorClick);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      observer.disconnect();
      for (const item of items) item.dataset.reveal = "";
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return null;
}
