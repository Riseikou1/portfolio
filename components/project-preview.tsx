"use client";

import Image from "next/image";
import { cyclePreviewFocus } from "./preview-focus";
import { useRef } from "react";
import { CloseIcon } from "./ui-icons";

type ProjectPreviewProps = {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  children?: React.ReactNode;
};

export function ProjectPreview({ title, children, ...image }: ProjectPreviewProps) {
  const trigger = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <a
        className="project-preview"
        href={image.src}
        ref={trigger}
        aria-haspopup="dialog"
        aria-label={`Enlarge ${title} screenshot`}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          dialog.current.showModal();
        }}
      >
        <Image {...image} alt={image.alt} unoptimized />
        <span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6" />
          </svg>
        </span>
      </a>
      <dialog
        onKeyDown={cyclePreviewFocus}
        className="document-dialog screenshot-dialog"
        ref={dialog}
        aria-label={`${title} screenshot`}
        onClose={() => {
          // The native close event can arrive after focus moved to another link.
          if (document.activeElement === document.body) trigger.current?.focus({ preventScroll: true });
        }}
      >
        <header className="dialog-header">
          <div>
            <h2>{title}</h2>
            <p>Scroll to explore the full image</p>
          </div>
          <button className="icon-button" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
            <CloseIcon />
          </button>
        </header>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <div className="screenshot-scroll" role="region" aria-label="Full-size screenshot" tabIndex={0}>
          <Image {...image} alt={image.alt} unoptimized />
        </div>
        {children}
      </dialog>
    </>
  );
}
