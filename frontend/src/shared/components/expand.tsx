"use client";

import { type ReactNode, useState } from "react";

/** Opens and closes smoothly around its content, so a message never makes the page jump. */
export function Expand({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  const open = Boolean(children);
  // Keeps the last message while it closes.
  const [shown, setShown] = useState(children);
  if (open && children !== shown) setShown(children);

  return (
    <div
      aria-hidden={!open}
      className={`grid transition-[grid-template-rows,opacity,visibility] duration-400 ease-out-soft ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"}`}
    >
      <div className="min-h-0 overflow-hidden">
        <div id={id} className={className}>
          {open ? children : shown}
        </div>
      </div>
    </div>
  );
}
