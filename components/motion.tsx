"use client";

import { useEffect } from "react";

function observePage(visited: WeakSet<HTMLElement>) {
  const scenes = new Set<HTMLElement>();
  const entering = new Set<HTMLElement>();
  const artworks = document.querySelectorAll<HTMLElement>(".work-stage, .portrait");
  let previous = Math.max(0, window.scrollY);
  let ascending = previous > 0 && location.hash !== "#work";
  let fast = false;

  function settle(group: HTMLElement) {
    visited.add(group);
    entering.delete(group);
    group.classList.remove("pending", "enter");
  }

  function reveal(group: HTMLElement) {
    if (visited.has(group)) return;
    visited.add(group);
    entering.add(group);
    group.classList.remove("pending");
    group.classList.add("enter");
  }

  function finish() {
    entering.forEach(settle);
  }

  function interact(event: Event) {
    if (!(event.target instanceof Element)) return;
    if (event.type === "pointerover" && !event.target.closest("a,button")) return;
    const group = event.target.closest<HTMLElement>("[data-group], .work-stage");
    // Scrolling under a stationary pointer must not cancel a project reveal.
    if (event.type === "pointerover" && group?.classList.contains("work-stage")) return;
    if (group) settle(group);
  }

  function anchor() {
    ascending = location.hash !== "#work";
    entering.forEach(group => {
      if (location.hash !== "#about" || !group.classList.contains("portrait")) settle(group);
    });
  }

  function scroll() {
    const y = Math.max(0, window.scrollY);
    const delta = y - previous;
    if (!delta) return;
    previous = y;
    ascending = delta < 0;
    fast = delta > Math.max(200, window.innerHeight * .27);
    if (ascending) finish();
  }

  // Start each visual once it is in view. A project and its branch
  // share one trigger, while the portrait uses its own brush stroke.
  let artObserver: IntersectionObserver;
  function observeArtwork() {
    artObserver?.disconnect();
    // On phones the image sits below the branch. Wait until enough of
    // both is on screen for the opening drops to be visible.
    const inset = Math.round(window.innerHeight * (window.innerWidth <= 704 ? .48 : .36));
    artObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const stage = entry.target as HTMLElement;
        observer.unobserve(stage);
        const openingAbout = location.hash === "#about" && stage.classList.contains("portrait");
        if ((ascending && !openingAbout) || entry.boundingClientRect.top < -window.innerHeight * .25 || stage.matches(":focus-within")) {
          settle(stage);
        } else {
          reveal(stage);
        }
      }
    }, { rootMargin: `0px 0px -${inset}px 0px` });
    for (const stage of artworks) {
      if (visited.has(stage)) continue;
      if (stage.getBoundingClientRect().top <= 1 || stage.matches(":focus-within")) {
        settle(stage);
      } else {
        stage.classList.add("pending");
        artObserver.observe(stage);
      }
    }
  }

  const atmosphere = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const scene = entry.target as HTMLElement;
      scene.classList.toggle("near", entry.isIntersecting);
      if (entry.isIntersecting) scenes.add(scene);
      else scenes.delete(scene);
    }
  });

  const content = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const group = entry.target as HTMLElement;
      content.unobserve(group);
      if (ascending || fast || entry.boundingClientRect.top < 0 || group.matches(":focus-within")) settle(group);
      else reveal(group);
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

  observeArtwork();
  document.querySelectorAll("[data-scene]").forEach(scene => atmosphere.observe(scene));
  document.querySelectorAll("[data-group]").forEach(group => content.observe(group));
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", observeArtwork);
  window.addEventListener("hashchange", anchor);
  document.addEventListener("animationend", complete);
  document.addEventListener("focusin", interact);
  document.addEventListener("pointerover", interact, { passive: true });
  document.addEventListener("pointerdown", interact, { passive: true });
  hero?.addEventListener("pointermove", offset, { passive: true });
  return () => {
    finish();
    artObserver.disconnect();
    atmosphere.disconnect();
    content.disconnect();
    artworks.forEach(stage => stage.classList.remove("pending"));
    scenes.forEach(scene => scene.classList.remove("near"));
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", observeArtwork);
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
