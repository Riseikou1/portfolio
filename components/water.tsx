"use client";

import { useEffect, useRef } from "react";

// Sample only the lake below the painted horizon. A damped wave field bends
// the original pixels according to the slope of the surface at each point.
export function Water({ horizon }: { horizon: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const surface = canvas.parentElement!;
    const scene = canvas.closest<HTMLElement>("[data-scene]")!;
    const source = surface.querySelector("img")!;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context || !("ResizeObserver" in window) || !("IntersectionObserver" in window)) return;
    const ctx = context;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let front: Float32Array, back: Float32Array;
    let original: Uint8ClampedArray, output: ImageData;
    let w = 0, h = 0, frame = 0, stopAt = 0, last = 0;
    let left = 0, right = 0, top = 0, bottom = 0;

    function reset() {
      cancelAnimationFrame(frame);
      canvas.style.opacity = "0";
      frame = w = 0;
    }

    function prepare(rect: DOMRect) {
      w = canvas.width = Math.min(1440, Math.round(rect.width));
      h = canvas.height = Math.round(rect.height * w / rect.width);
      left = w;
      top = h;
      right = bottom = 0;
      const start = source.naturalHeight * horizon;
      ctx.drawImage(source, 0, start, source.naturalWidth, source.naturalHeight - start, 0, 0, w, h);
      original = ctx.getImageData(0, 0, w, h).data;
      output = ctx.createImageData(w, h);
      output.data.set(original);
      front = new Float32Array(w * h);
      back = new Float32Array(w * h);
    }

    function step() {
      // A wave travels at most one pixel per step. Only update the part
      // of the lake it can reach, even when the surface spans two screens.
      left = Math.max(1, left - 1);
      right = Math.min(w - 1, right + 1);
      top = Math.max(1, top - 1);
      bottom = Math.min(h - 1, bottom + 1);
      // A wider horizontal spread gives the ripples perspective.
      for (let y = top; y < bottom; y++) {
        for (let i = y*w+left; i < y*w+right; i++) {
          back[i] = ((front[i-1] + front[i+1]) * .79 + (front[i-w] + front[i+w]) * .21 - back[i]) * .98;
        }
      }
      [front, back] = [back, front];
    }

    function render(time: number) {
      if (time >= stopAt || reduced.matches) return reset();
      frame = requestAnimationFrame(render);
      if (time - last < 16) return;
      last = time;
      for (let i = 0; i < 3; i++) step();
      const pixels = output.data;
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) {
          const i = y*w+x;
          const dx = front[i-1] - front[i+1];
          const dy = front[i-w] - front[i+w];
          const u = Math.max(0, Math.min(w-1, Math.round(x+dx*1.6)));
          const v = Math.max(0, Math.min(h-1, Math.round(y+dy*2)));
          const src = (v*w+u)*4;
          const light = dy*6 - dx*2;
          pixels[i*4] = original[src] + light;
          pixels[i*4+1] = original[src+1] + light;
          pixels[i*4+2] = original[src+2] + light;
        }
      }
      ctx.putImageData(output, 0, 0, left, top, right-left, bottom-top);
      canvas.style.opacity = "1";
    }

    function disturb(event: PointerEvent) {
      if (reduced.matches || !source.naturalWidth || !source.complete) return;
      const rect = canvas.getBoundingClientRect();
      if (event.clientY < rect.top || event.clientY > rect.bottom || !rect.width || !rect.height) return;
      if (!w) prepare(rect);
      const cx = Math.round((event.clientX - rect.left) * w / rect.width);
      const cy = Math.round((event.clientY - rect.top) * h / rect.height);
      const force = event.type === "pointerdown" ? 16 : 6;
      left = Math.min(left, cx - 12);
      right = Math.max(right, cx + 13);
      top = Math.min(top, cy - 6);
      bottom = Math.max(bottom, cy + 7);
      for (let y = -6; y <= 6; y++) {
        for (let x = -12; x <= 12; x++) {
          if (cy+y < 1 || cy+y >= h-1 || cx+x < 1 || cx+x >= w-1) continue;
          const i = (cy+y)*w + cx+x;
          front[i] = Math.min(22,front[i]+force * Math.max(0,1-x*x/144-y*y/36));
        }
      }
      stopAt = performance.now()+2000;
      if (!frame) frame = requestAnimationFrame(render);
    }
    const resize = new ResizeObserver(reset);
    resize.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) reset(); });
    visible.observe(scene);
    scene.addEventListener("pointermove", disturb, { passive: true });
    scene.addEventListener("pointerdown", disturb, { passive: true });
    return () => {
      reset();
      resize.disconnect();
      visible.disconnect();
      scene.removeEventListener("pointermove", disturb);
      scene.removeEventListener("pointerdown", disturb);
    };
  }, [horizon]);
  return <canvas ref={ref} />;
}
