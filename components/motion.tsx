"use client";

import { useEffect } from "react";

function observePage(visited: WeakSet<HTMLElement>) {
  const scenes = new Set<HTMLElement>();
  const entering = new Set<HTMLElement>();
  let previous = Math.max(0, window.scrollY);
  let ascending = previous > 0 || !!location.hash;
  let fast = false;
  let frame = 0;

  function settle(group: HTMLElement) {
    visited.add(group);
    entering.delete(group);
    group.classList.remove("enter");
  }

  function finish() {
    entering.forEach(settle);
  }

  function interact(event: Event) {
    const group = event.target instanceof Element && event.target.closest<HTMLElement>("[data-group]");
    if (group && (event.type !== "pointerover" || (event.target as Element).closest("a,button"))) settle(group);
  }

  function anchor() {
    ascending = true;
    finish();
  }

  // Only paint decorative layers. No scroll writes or measurements of animated children.
  function paint() {
    frame = 0;
    if (ascending) return;
    const height = window.innerHeight;
    for (const scene of scenes) {
      const { top, bottom } = scene.getBoundingClientRect();
      const start = scene.classList.contains("opening") ? 0 : height * 0.9;
      const arrive = Math.min(1, Math.max(0, (start - top) / (height * 0.32)));
      const exit = Math.min(1, Math.max(0, (height * 0.75 - bottom) / (height * 0.3)));
      scene.style.setProperty("--progress", (arrive + exit).toFixed(3));
    }
  }

  const desktop = matchMedia("(min-width: 701px)");
  function schedule() {
    if (desktop.matches && !frame) frame = requestAnimationFrame(paint);
  }

  function scroll() {
    const y = Math.max(0, window.scrollY);
    const delta = y - previous;
    if (Math.abs(delta) < 2) return;
    previous = y;
    ascending = delta < 0;
    fast = delta > Math.max(200, window.innerHeight * 0.27);
    if (ascending || fast) finish();
    if (!ascending) schedule();
  }

  const atmosphere = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const scene = entry.target as HTMLElement;
      scene.classList.toggle("near", entry.isIntersecting);
      if (entry.isIntersecting) scenes.add(scene);
      else scenes.delete(scene);
    }
    schedule();
  });

  const content = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const group = entry.target as HTMLElement;
      content.unobserve(group);
      if (visited.has(group)) continue;
      visited.add(group);
      if (ascending || fast || entry.boundingClientRect.top < 0 || group.matches(":focus-within")) continue;
      entering.add(group);
      group.classList.add("enter");
    }
  }, { rootMargin: "0px 0px 6px 0px" });

  function complete(event: AnimationEvent) {
    if (event.animationName === "group-end" && event.target instanceof HTMLElement) settle(event.target);
  }

  const fine = matchMedia("(pointer: fine) and (hover: hover)");
  const hero = document.querySelector<HTMLElement>(".opening");
  function offset(event: PointerEvent) {
    if (!hero || !scenes.has(hero) || !fine.matches || event.pointerType === "touch") return;
    hero.style.setProperty("--x", (event.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--y", (event.clientY / innerHeight - 0.5).toFixed(3));
  }

  document.querySelectorAll("[data-scene]").forEach(scene => atmosphere.observe(scene));
  document.querySelectorAll("[data-group]").forEach(group => content.observe(group));
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", anchor);
  document.addEventListener("animationend", complete);
  document.addEventListener("focusin", interact);
  document.addEventListener("pointerover", interact, { passive: true });
  document.addEventListener("pointerdown", interact, { passive: true });
  hero?.addEventListener("pointermove", offset, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    finish();
    atmosphere.disconnect();
    content.disconnect();
    scenes.forEach(scene => scene.classList.remove("near"));
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", anchor);
    document.removeEventListener("animationend", complete);
    document.removeEventListener("focusin", interact);
    document.removeEventListener("pointerover", interact);
    document.removeEventListener("pointerdown", interact);
    hero?.removeEventListener("pointermove", offset);
  };
}

export function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const visited = new WeakSet<HTMLElement>();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    function update() {
      cleanup?.();
      cleanup = motion.matches ? undefined : observePage(visited);
    }
    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      cleanup?.();
    };
  }, []);
  return null;
}
