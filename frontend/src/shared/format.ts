const number = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 });
const long = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const short = new Intl.RelativeTimeFormat("en", { numeric: "auto", style: "narrow" });

export const aed = (amount: number) => `AED ${number.format(amount)}`;

export const quoteCountLabel = (count: number) =>
  count === 0 ? "No quotes yet" : count === 1 ? "1 quote" : `${count} quotes`;

/** "2 hours ago", or "2h ago" for small spaces. */
export function timeAgo(iso: string, relative = long): string {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return relative.format(-minutes, "minute");
  if (minutes < 24 * 60) return relative.format(-Math.round(minutes / 60), "hour");
  return relative.format(-Math.round(minutes / (24 * 60)), "day");
}

export const shortTimeAgo = (iso: string) => timeAgo(iso, short);

/** "1,500" becomes 1500 and an empty box becomes undefined. Anything else is NaN, which the API rejects. */
export function parseAmount(value: FormDataEntryValue | null): number | undefined {
  const text = String(value ?? "").replace(/[\s,]/g, "");
  if (text === "") return undefined;
  return /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : NaN;
}

/** True for a few seconds after saving, so a new card can be highlighted. */
export const isRecent = (iso: string) => Date.now() - new Date(iso).getTime() < 10_000;
