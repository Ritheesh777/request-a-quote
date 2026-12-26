import Link from "next/link";

/** The mark is a house drawn as the letter Q, for "quote". The same drawing is in app/icon.svg. */
export function Brand() {
  return (
    <Link href="/" className="flex w-fit items-center gap-3 py-1 font-extrabold tracking-[-0.03em] sm:text-lg">
      <svg viewBox="0 0 1024 1024" aria-hidden className="size-11">
        <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
          <stop className="[stop-color:var(--color-coral)]" />
          <stop offset="1" className="[stop-color:var(--color-sun)]" />
        </linearGradient>
        <rect width="1024" height="1024" rx="250" fill="url(#brand)" />
        <g transform="translate(512 512) scale(1.3) translate(-530 -515)" fill="none" strokeWidth="72" strokeLinecap="round" strokeLinejoin="round" className="stroke-ink">
          <path d="M290 480 486 292Q512 268 538 292L734 480V670Q734 722 682 722H342Q290 722 290 670Z" />
          <path d="M606 594 776 764" />
        </g>
      </svg>
      <span className="whitespace-nowrap max-[379px]:sr-only">Request a Quote</span>
    </Link>
  );
}
