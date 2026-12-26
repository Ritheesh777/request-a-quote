import { z } from "zod";
import { NotFoundError } from "./errors.js";

const MAX_AED = 1_000_000;

/** A required one-line text field. */
export const text = (label: string, min: number, max: number) =>
  z
    .string({ error: `Enter ${label}.` })
    .trim()
    .min(1, `Enter ${label}.`)
    .min(min, `Use at least ${min} characters.`)
    .max(max, `Use ${max} characters or fewer.`)
    // Postgres rejects null bytes, and no control character belongs in a one-line field.
    .regex(/^\P{Cc}*$/u, "Remove line breaks and special control characters.");

/** A required amount in whole dirhams. */
export const aed = (label: string) =>
  z
    .number({ error: `Enter ${label} in AED, using numbers only.` })
    .int("Use whole dirhams, without decimals.")
    .min(1, "Enter an amount of at least AED 1.")
    .max(MAX_AED, `Enter an amount up to AED ${MAX_AED.toLocaleString("en-US")}.`);

const idSchema = z.coerce.number().int().positive().max(2_147_483_647);

/** Reads a request id from the address. Anything that cannot be an id is simply not found. */
export function parseRequestId(value: unknown): number {
  const result = idSchema.safeParse(value);
  if (!result.success) throw new NotFoundError("This request does not exist.");
  return result.data;
}
