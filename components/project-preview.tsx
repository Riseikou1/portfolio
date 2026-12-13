"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CloseIcon } from "./ui-icons";

type ProjectPreviewProps = {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  reveal?: boolean;
  children?: React.ReactNode;
};

export function ProjectPreview({ title, reveal, children, ...image }: ProjectPreviewProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const preview = trigger.current;
    if (!reveal || !preview || !("IntersectionObserver" in window)) return;

    const work = preview.closest("section");
    // Leave an already readable preview still when the page hydrates.
    const threshold = 0.45;
    const bounds = preview.getBoundingClientRect();
    if (!work || location.hash || bounds.top + bounds.height * threshold <= innerHeight ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.intersectionRatio >= threshold)) {
        observer.disconnect();
        if (!work.matches(":target, :focus-within")) preview.classList.add("resolve");
      }
    }, { threshold });

    function finish() {
      observer.disconnect();
      preview?.classList.remove("resolve");
    }

    observer.observe(preview);
    work.addEventListener("focusin", finish);
    window.addEventListener("hashchange", finish);
    return () => {
      finish();
      work.removeEventListener("focusin", finish);
      window.removeEventListener("hashchange", finish);
    };
  }, [reveal]);

  return (
    <>
      <button
        type="button"
        className="project-preview"
        ref={trigger}
        aria-haspopup="dialog"
        aria-label={`Enlarge ${title} screenshot`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image {...image} alt={image.alt} unoptimized />
        <span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6" />
          </svg>
        </span>
      </button>
      <dialog
        className="document-dialog screenshot-dialog"
        ref={dialog}
        aria-label={`${title} screenshot`}
        onClose={() => trigger.current?.focus()}
      >
        <header className="dialog-header">
          <div>
            <h2>{title}</h2>
            <p>Scroll sideways to see the full image</p>
          </div>
          <button className="icon-button" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
            <CloseIcon />
          </button>
        </header>
        {/* Keep the full-width image scrollable by keyboard on narrow screens. */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <div className="screenshot-scroll" role="region" aria-label="Full-size screenshot" tabIndex={0}>
          <Image {...image} alt={image.alt} unoptimized />
        </div>
        {children}
      </dialog>
    </>
  );
}
