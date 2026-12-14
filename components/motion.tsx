"use client";

import { useEffect } from "react";

function observePage(visited: WeakSet<HTMLElement>) {
  const scenes = new Set<HTMLElement>();
  const entering = new Set<HTMLElement>();
  const accelerated = new WeakSet<HTMLElement>();
  const projects = new Map<HTMLElement, { branch: HTMLElement; card: HTMLElement }>();
  let previous = Math.max(0, window.scrollY);
  let ascending = previous > 0 && location.hash !== "#work";
  let fast = false;
  let frame = 0;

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
    const group = event.target.closest<HTMLElement>("[data-group], .project-grid");
    // A stationary pointer can land on the preview as the stage pins.
    if (event.type === "pointerover" && group?.classList.contains("project-grid")) return;
    if (group) settle(group);
  }

  function anchor() {
    ascending = location.hash !== "#work";
    finish();
    schedule();
  }

  // CSS holds the stage while the article scrolls past it. The entrance
  // runs on time, so pausing the wheel never leaves the text half written.
  function paint() {
    frame = 0;
    const height = window.innerHeight;
    for (const scene of scenes) {
      const project = projects.get(scene);
      if (!project) continue;
      const { top } = scene.getBoundingClientRect();
      const { branch, card } = project;
      const flow = scene.classList.contains("flow");
      if ((ascending && top <= height * .6) || top < -height * .72) {
        if (entering.has(branch) || !visited.has(branch)) settle(branch);
        if (entering.has(card) || !visited.has(card)) settle(card);
        continue;
      }

      if (top <= height * .6) reveal(branch);
      if (top <= (flow ? height * .48 : 1)) reveal(card);
      // Let a quick pass catch up before the stage releases.
      const progress = Math.max(0, Math.min(1, -top / height));
      scene.style.setProperty("--progress", progress.toFixed(3));
      if (progress > .36 && entering.has(card) && !accelerated.has(card)) {
        accelerated.add(card);
        for (const animation of card.getAnimations({ subtree: true })) {
          if (animation.playbackRate === 1) animation.updatePlaybackRate(3);
        }
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function scroll() {
    const y = Math.max(0, window.scrollY);
    const delta = y - previous;
    if (!delta) return;
    previous = y;
    ascending = delta < 0;
    fast = delta > Math.max(200, window.innerHeight * .27);
    if (ascending) finish();
    schedule();
  }

  function fit() {
    for (const [scene, { card }] of projects) {
      const stage = card.parentElement!;
      scene.classList.toggle("flow", stage.offsetHeight > window.innerHeight + 1);
    }
    schedule();
  }

  const resize = new ResizeObserver(fit);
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

  document.querySelectorAll<HTMLElement>(".featured").forEach(scene => {
    const card = scene.querySelector<HTMLElement>(".project-grid")!;
    const branch = scene.querySelector<HTMLElement>(".branch")!;
    projects.set(scene, { card, branch });
    resize.observe(card.parentElement!);
    if (scene.getBoundingClientRect().top <= 1 || card.matches(":focus-within")) {
      settle(card);
      settle(branch);
    } else {
      if (!visited.has(card)) card.classList.add("pending");
      if (!visited.has(branch)) branch.classList.add("pending");
    }
  });
  fit();
  document.querySelectorAll("[data-scene]").forEach(scene => atmosphere.observe(scene));
  document.querySelectorAll("[data-group]").forEach(group => content.observe(group));
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", fit);
  window.addEventListener("hashchange", anchor);
  document.addEventListener("animationend", complete);
  document.addEventListener("focusin", interact);
  document.addEventListener("pointerover", interact, { passive: true });
  document.addEventListener("pointerdown", interact, { passive: true });
  hero?.addEventListener("pointermove", offset, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    finish();
    resize.disconnect();
    atmosphere.disconnect();
    content.disconnect();
    for (const [scene, { card, branch }] of projects) {
      scene.classList.remove("flow");
      card.classList.remove("pending");
      branch.classList.remove("pending");
    }
    scenes.forEach(scene => scene.classList.remove("near"));
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", fit);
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
    if (!("IntersectionObserver" in window) || !("ResizeObserver" in window)) return;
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
