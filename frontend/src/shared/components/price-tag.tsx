import { aed } from "@/shared/format";

/** A paper price tag on a string, for the top left corner of a card. It swings a little when the card is pointed at. */
export function PriceTag({ label, amount }: { label: string; amount: number }) {
  return (
    <p className="flex origin-[0.5rem_-1rem] -rotate-3 text-ink drop-shadow-[0_4px_6px_rgb(10_11_40/0.45)] transition-transform duration-500 ease-out-soft group-hover:rotate-3">
      <svg aria-hidden viewBox="0 0 24 38" className="h-9.5 w-6 shrink-0 overflow-visible" fill="none">
        {/* The hole is cut out of the paper, so the photo shows through it. */}
        <path
          fillRule="evenodd"
          className="fill-white"
          d="M24 0H16.6a6 6 0 0 0-4.6 2.1L1.5 14.7A6 6 0 0 0 0 18.6v.8a6 6 0 0 0 1.5 3.9L12 35.9A6 6 0 0 0 16.6 38H24ZM18 19a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z"
        />
        <circle cx="14" cy="19" r="5" strokeWidth="2" className="stroke-coral" />
        <path d="M13 19C6 12 5 0 6-20M15 18C12 9 10 0 10-20" strokeWidth="1.5" strokeLinecap="round" className="stroke-white" />
      </svg>
      <span className="-ml-px flex h-9.5 items-center rounded-r-lg bg-white pr-3.5 pl-1.5 text-lg font-extrabold tracking-[-0.02em] whitespace-nowrap tabular-nums">
        <span className="sr-only">{label} </span>
        {aed(amount)}
      </span>
    </p>
  );
}
