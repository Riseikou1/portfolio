// A stop is a composition that fits on screen. Stack long sections into
// separate stops on phones, keeping side-by-side items together on desktop.
type Stop = { y: number; groups: HTMLElement[] };
const storageKey = "portfolio:reveals:v1";

export function firstScroll(reveal: (group: HTMLElement) => void, settle: (group: HTMLElement) => void) {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
  const ids = new Map<HTMLElement, string>();
  const seen = new Set<string>();
  try {
    sessionStorage.getItem(storageKey)?.split(",").forEach(id => seen.add(id));
  } catch { /* Private browsing can disable storage. */ }

  const entries = sections.map(section => {
    const project = section.classList.contains("featured");
    const groups = Array.from(section.querySelectorAll<HTMLElement>(project ? ".branch, .project-grid" : "[data-group]"));
    groups.forEach((group, i) => {
      const id = section.dataset.stop + "-" + i;
      ids.set(group, id);
      if (seen.has(id)) settle(group);
    });
    return { section, project, groups };
  });

  let stops: Stop[] = [];
  let active: Stop | undefined;
  let previous = window.scrollY;
  let timer = 0;
  let lastOvershoot = 0;
  let navigating = false;
  const events = new AbortController();
  const { signal } = events;

  function measure() {
    const height = window.innerHeight;
    const max = document.documentElement.scrollHeight - height;
    stops = [];
    function add(top: number, bottom: number, groups: HTMLElement[]) {
      const y = Math.round(Math.min(max, top + window.scrollY - Math.max(0, (height - (bottom-top)) / 2)));
      if (y > 0) stops.push({ y, groups });
    }
    for (const { section, project, groups } of entries) {
      const pending = groups.filter(group => !seen.has(ids.get(group)!));
      if (!pending.length) continue;
      const rect = section.getBoundingClientRect();
      if (project || rect.height <= height) {
        add(rect.top, rect.bottom, pending);
        continue;
      }
      let batch: HTMLElement[] = [];
      let top = 0, bottom = 0;
      for (const group of pending) {
        const box = group.getBoundingClientRect();
        if (batch.length && box.bottom - top > height - 32 && box.top >= bottom - 1) {
          add(top, bottom, batch);
          batch = [];
        }
        if (!batch.length) top = bottom = box.top;
        batch.push(group);
        bottom = Math.max(bottom, box.bottom);
      }
      if (batch.length) add(top, bottom, batch);
    }
  }

  function release() {
    window.clearTimeout(timer);
    document.documentElement.removeAttribute("data-revealing");
    active = undefined;
    if (!stops.length) disconnect();
  }

  function remember(stop: Stop) {
    stops = stops.filter(item => item !== stop);
    stop.groups.forEach(group => seen.add(ids.get(group)!));
    try { sessionStorage.setItem(storageKey, [...seen].join(",")); } catch { /* Keep in memory. */ }
  }

  function releaseWhenStill(stop: Stop) {
    if (active !== stop) return;
    // A fast touch fling can outlive the drawing. Discard its tail so the
    // page won't drift forward as soon as the last stroke has finished.
    if (performance.now() - lastOvershoot < 100) {
      window.setTimeout(() => releaseWhenStill(stop), 100);
    } else {
      release();
    }
  }

  function hold(stop: Stop) {
    active = stop;
    document.documentElement.setAttribute("data-revealing", "");
    previous = stop.y;
    window.scrollTo({ top: stop.y, behavior: "instant" });
    remember(stop);
    stop.groups.forEach(reveal);

    // Wait for the actual entrance, even if it started on approach.
    // A brief minimum stop catches momentum. The timeout covers cancelled CSS.
    timer = window.setTimeout(release, 3500);
    const ends = stop.groups.flatMap(group => group.getAnimations())
      .filter(a => "animationName" in a && a.animationName === "group-end")
      .map(a => a.finished.catch(() => {}));
    const minimum = new Promise(resolve => window.setTimeout(resolve, 650));
    Promise.all([...ends, minimum]).then(() => releaseWhenStill(stop));
  }

  function next(y: number) {
    return stops.find(stop => previous < stop.y && y >= stop.y);
  }

  function scroll() {
    const y = Math.max(0, window.scrollY);
    if (navigating || y < previous - 1) {
      if (active) release();
    } else if (active && y > active.y + 1) {
      lastOvershoot = performance.now();
      window.scrollTo({ top: active.y, behavior: "instant" });
      return;
    } else if (!active) {
      const stop = next(y);
      if (stop) return hold(stop);
    }
    previous = y;
  }

  // Limit the wheel event that would cross a stop before the compositor
  // can display a later section. The scroll handler also covers touch and keys.
  function wheel(event: WheelEvent) {
    if (event.ctrlKey || event.deltaY <= 0 || !event.cancelable || navigating ||
        (event.target instanceof Element && event.target.closest("dialog"))) return;
    const stop = active || (event.deltaMode === 0 && next(window.scrollY + event.deltaY));
    if (!stop) return;
    event.preventDefault();
    if (!active) hold(stop);
  }

  // Explicit links, keyboard focus and browser history take priority.
  function navigate() {
    if (active) release();
    navigating = true;
    requestAnimationFrame(() => {
      if (signal.aborted) return;
      previous = window.scrollY;
      navigating = false;
      const target = document.querySelector(":target[data-stop]");
      const arrived = stops.find(stop => target?.contains(stop.groups[0]) && Math.abs(stop.y - previous) < innerHeight / 2);
      if (arrived) remember(arrived);
      if (!stops.length) disconnect();
    });
  }

  const resize = new ResizeObserver(measure);
  function disconnect() {
    events.abort();
    resize.disconnect();
    window.clearTimeout(timer);
    document.documentElement.removeAttribute("data-revealing");
    active = undefined;
  }

  measure();
  if (!stops.length) return disconnect;
  if (location.hash) navigate();
  resize.observe(document.body);
  entries.forEach(({ section }) => resize.observe(section));
  window.addEventListener("resize", measure, { signal });
  window.addEventListener("scroll", scroll, { passive: true, signal });
  window.addEventListener("wheel", wheel, { passive: false, signal });
  window.addEventListener("hashchange", navigate, { signal });
  window.addEventListener("popstate", navigate, { signal });
  document.addEventListener("click", event => {
    if (event.target instanceof Element && event.target.closest('a[href*="#"]')) navigate();
  }, { capture: true, signal });
  document.addEventListener("focusin", event => {
    if (!(event.target instanceof Element) || event.target.closest("dialog")) return;
    const bounds = event.target.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) navigate();
  }, { signal });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) release();
  }, { signal });
  return disconnect;
}
