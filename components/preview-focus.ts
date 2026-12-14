import type { KeyboardEvent } from "react";

// The native modal makes the page inert. Cycle Tab inside the preview as well.
export function cyclePreviewFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const items = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]');
  const first = items[0];
  const last = items[items.length - 1];
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}
