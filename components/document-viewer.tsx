"use client";

import Image from "next/image";
import { cyclePreviewFocus } from "./preview-focus";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, CloseIcon } from "./ui-icons";

export type PreviewDocument = {
  pdf: string;
  images: string[];
  title: string;
  detail: string;
  width: number;
  height: number;
};

export function DocumentViewer({ documents }: { documents: PreviewDocument[] }) {
  const [active, setActive] = useState<PreviewDocument | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const pages = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function openPreview(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[data-document-preview]");
      if (!link || typeof dialog.current?.showModal !== "function") return;

      const document = documents.find(item => item.pdf === link.pathname);
      if (!document) return;

      event.preventDefault();
      trigger.current = link;
      setActive(document);
    }

    document.addEventListener("click", openPreview);
    return () => document.removeEventListener("click", openPreview);
  }, [documents]);

  useEffect(() => {
    if (!active || !dialog.current || !pages.current) return;
    dialog.current.showModal();
    // The same #page=N links work in a PDF reader without JavaScript.
    const page = Number(trigger.current?.hash.slice("#page=".length));
    const target = pages.current.children[page - 1];
    if (target) {
      pages.current.scrollTop = target.getBoundingClientRect().top - pages.current.children[0].getBoundingClientRect().top;
    }
  }, [active]);

  function closePreview() {
    dialog.current?.close();
    const opener = trigger.current;
    trigger.current = null;
    setActive(null);
    opener?.focus({ preventScroll: true });
  }

  return (
    <dialog
      onKeyDown={cyclePreviewFocus}
      className="document-dialog"
      ref={dialog}
      aria-labelledby="document-preview-title"
      onCancel={event => {
        event.preventDefault();
        closePreview();
      }}
    >
      {active && (
        <>
          <header className="dialog-header">
            <div>
              <h2 id="document-preview-title">{active.title}</h2>
              <p>{active.detail}</p>
            </div>
            <div className="dialog-actions">
              <button className="icon-button" type="button" aria-label="Close preview" onClick={closePreview}>
                <CloseIcon />
              </button>
              <a className="button button-secondary" href={active.pdf} target="_blank" rel="noreferrer">
                Open PDF <ArrowUpRightIcon />
              </a>
            </div>
          </header>
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div ref={pages} className="dialog-image" role="region" aria-label="Document preview" tabIndex={0}>
            {active.images.map((src, index) => (
              <Image key={src} src={src} alt={`${active.title}, page ${index + 1} of ${active.images.length}`} width={active.width} height={active.height} unoptimized />
            ))}
          </div>
        </>
      )}
    </dialog>
  );
}
