"use client";

import { notFound } from "next/navigation";

/**
 * Shows the "not found" page with a 404 status.
 * It runs in a client component because React's development tools report a false error when a server component does it.
 */
export function RequestMissing(): never {
  notFound();
}
