"use client";

import { Check } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { tray } from "@/shared/components/fields";
import { aed } from "@/shared/format";
import type { Quote } from "../types";

type ListedQuote = Quote & { sent: string };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0])
    .join("")
    .toUpperCase();

function AgainstBudget({ amount, budget }: { amount: number; budget: number }) {
  const over = amount > budget;
  return (
    <p className={`mt-2 w-fit rounded-lg px-2 py-0.5 text-[0.8125rem] font-bold whitespace-nowrap ${over ? "bg-[#fdeae6] text-alert" : "bg-[#e2f5ec] text-good"}`}>
      {amount === budget ? "On budget" : `${aed(Math.abs(budget - amount))} ${over ? "over" : "under"}`}
      {amount !== budget && <span className="sr-only"> budget</span>}
    </p>
  );
}

function LowestQuote({ quote, budget, only }: { quote: ListedQuote; budget: number; only: boolean }) {
  return (
    <div className="flex min-h-40 flex-1 flex-col justify-between gap-4 rounded-2xl bg-best p-4 text-white shadow-raised sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[0.8125rem] font-bold whitespace-nowrap text-ink">
          <Check aria-hidden className="size-4" strokeWidth={2.6} />
          {only ? "First quote" : "Lowest price"}
        </p>
        <p className="text-right text-sm font-semibold">Sent {quote.sent}</p>
      </div>
      <div className="flex flex-col gap-x-5 gap-y-2.5 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="min-w-0 text-xl leading-tight font-extrabold tracking-[-0.02em] wrap-anywhere sm:text-2xl">{quote.providerName}</h3>
        <div className="flex shrink-0 flex-col sm:items-end">
          <p className="text-4xl leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap tabular-nums sm:text-5xl">{aed(quote.amountAed)}</p>
          <AgainstBudget amount={quote.amountAed} budget={budget} />
        </div>
      </div>
    </div>
  );
}

function OtherQuote({ quote, budget }: { quote: ListedQuote; budget: number }) {
  return (
    <div className="flex min-h-21 flex-1 items-center gap-3 rounded-2xl bg-white p-3 shadow-raised sm:gap-3.5 sm:px-4">
      <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-tray font-extrabold text-plum max-[374px]:hidden">
        {initials(quote.providerName)}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-bold wrap-anywhere sm:text-lg">{quote.providerName}</h3>
        <p className="text-sm font-medium text-muted">Sent {quote.sent}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end">
        <p className="text-xl leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap tabular-nums sm:text-2xl">{aed(quote.amountAed)}</p>
        <AgainstBudget amount={quote.amountAed} budget={budget} />
      </div>
    </div>
  );
}

/** Quotes arrive cheapest first. The first one gets the large card. */
export function QuoteList({ quotes, budget }: { quotes: ListedQuote[]; budget: number }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 300, damping: 32 }}>
      <ul className={`${tray} -mb-2 flex flex-1 flex-col`}>
        {quotes.map((quote, index) => (
          <motion.li key={quote.id} layout="position" className={`flex animate-fade ${index === 0 ? "flex-[1.8]" : "flex-1"}`}>
            {index === 0 ? <LowestQuote quote={quote} budget={budget} only={quotes.length === 1} /> : <OtherQuote quote={quote} budget={budget} />}
          </motion.li>
        ))}
      </ul>
    </MotionConfig>
  );
}
