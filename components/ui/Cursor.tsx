"use client";

import { useCursor } from "@/hooks/useCursor";

/**
 * Renders the dot + ring that follow the pointer and expands when
 * the user hovers an interactive element. Hidden on touch devices
 * via the matching CSS media query.
 */
export function Cursor() {
  useCursor();

  return (
    <>
      <div className="cursor" id="cursor" aria-hidden="true" />
      <div className="cursor-ring" id="cursor-ring" aria-hidden="true" />
    </>
  );
}