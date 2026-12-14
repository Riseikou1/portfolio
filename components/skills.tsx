"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { skills } from "../app/portfolio";
import { InkText } from "./ink-text";

const steps = [
  ["Question", "Which parts of a research question have published papers already answered?"],
  ["Experiment", "I retrieve papers from OpenAlex and rank passages by field and section to find evidence on both sides."],
  ["Evaluate", "I check each quotation against the original paper and look for counterexamples that could change the conclusion."],
];

function Process() {
  return (
    <fieldset className="process">
      <legend className="eyebrow">Behind Research-GAP</legend>
      <div className="steps">
        {steps.map(([step, detail], index) => (
          <div key={step}>
            <label>
              <input type="radio" name="process" value={step} defaultChecked={index === 0} />
              <svg viewBox="0 0 100 44" fill="none" aria-hidden="true">
                <path d="M7 26C9 4 79 2 92 19S60 43 29 37Q8 34 8 26" />
                <path d="M82 24C79 37 19 37 19 24S79 11 82 23" />
                <ellipse cx="50" cy="23" rx="18" ry="6" />
                <circle cx="50" cy="22" r="3.5" />
              </svg>
              {step}
            </label>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

export function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const tooltip = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const label = tooltip.current;
    if (!active || !label) return;
    const position = () => {
      const { left, width } = label.parentElement!.getBoundingClientRect();
      const x = left + (width - label.offsetWidth) / 2;
      const limit = document.documentElement.clientWidth - label.offsetWidth - 8;
      label.style.setProperty("--shift", `${Math.max(8, Math.min(x, limit)) - x}px`);
    };
    position();
    const resize = new ResizeObserver(position);
    resize.observe(label);
    window.addEventListener("resize", position);
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    document.addEventListener("keydown", dismiss);
    return () => {
      resize.disconnect();
      document.removeEventListener("keydown", dismiss);
      window.removeEventListener("resize", position);
    };
  }, [active]);

  return (
    <section className="wrap section skills" id="skills" data-stop="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div data-group="">
        <h2 id="skills-title"><InkText>Skills &amp; process</InkText></h2>
        <p><InkText>I start with a question, run a small experiment, and look for evidence that might change my answer.</InkText></p>
        <Process />
      </div>
      <div className="toolkit" data-group="">
        {skills.map(({ label, tools }, row) => (
          <div key={label}>
            <h3><InkText>{label}</InkText></h3>
            <ul aria-label={label}>
              {tools.map(([name, icon], i) => (
                <li key={icon} style={{ "--order": row * 3 + i } as CSSProperties}>
                  <button type="button" className="skill-tile" aria-label={name} aria-expanded={active === icon}
                    onPointerEnter={event => { if (event.pointerType !== "touch") setActive(icon); }}
                    onPointerLeave={event => { if (event.pointerType !== "touch") setActive(null); }}
                    onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setActive(icon); }}
                    onBlur={() => setActive(current => current === icon ? null : current)}
                    onClick={event => {
                      event.currentTarget.focus({ preventScroll: true });
                      setActive(icon);
                    }}>
                    <Image width={34} height={34} unoptimized src={`/skills/${icon}.svg`} alt="" />
                    <span ref={active === icon ? tooltip : null} aria-hidden="true">{name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <details className="research-notes">
          <summary>Research &amp; training</summary>
          <p>I work with neural networks, transformers and cross-attention for computer vision and language models. My research also involves data processing and synthesizing evidence from papers.</p>
          <p>I’m exploring the Muon optimizer, FlashAttention-3, multi-GPU training with DDP and FSDP, mixed precision and GPU profiling.</p>
        </details>
      </div>
    </section>
  );
}
