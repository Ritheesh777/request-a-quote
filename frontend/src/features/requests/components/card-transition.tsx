"use client";

import { type ReactNode, ViewTransition } from "react";
import { useArriving } from "@/shared/components/cross-fade";

/**
 * The photo panel on the request page uses the same name, so the card grows into it.
 * A name may be on the page only once, so a new card waits for the old one to go before taking it.
 */
export function CardTransition({ id, children }: { id: number; children: ReactNode }) {
  const arriving = useArriving();
  return (
    <ViewTransition name={arriving ? undefined : `request-${id}`} share="card" default="none">
      {children}
    </ViewTransition>
  );
}
