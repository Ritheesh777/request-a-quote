import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/shared/components/photo";
import { PriceTag } from "@/shared/components/price-tag";
import { categoryLook, requestPhoto } from "../categories";
import type { QuoteRequest } from "../types";
import { CardTransition } from "./card-transition";

export type RequestCardData = QuoteRequest & { posted: string; isNew: boolean };

/** `large` is the newest request, which takes up four spaces in the grid. */
export function RequestCard({ request, large, photoSizes }: { request: RequestCardData; large: boolean; photoSizes: string }) {
  const { Icon } = categoryLook(request.category);

  return (
    <CardTransition id={request.id}>
      <article className="on-photo group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-ink p-4 text-white shadow-below sm:p-5">
        <Photo
          photo={requestPhoto(request)}
          sizes={photoSizes}
          className="-z-20 transition-transform duration-900 ease-out-soft group-hover:scale-107"
        />
        {/* Only the part behind the text is darkened, so the picture stays clear. */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-52 bg-linear-to-t from-ink from-25% via-ink/70 via-60% to-transparent" />

        {/* Both sit above the faces in the photos. If a large budget leaves no room, the time moves below it. */}
        <div className="absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2">
          <PriceTag label="Budget" amount={request.budgetAed} />
          {request.isNew ? (
            <p className="ml-auto flex h-8 animate-pop items-center rounded-xl bg-sunrise px-3 text-sm font-bold text-ink">Just added</p>
          ) : (
            <p className="ml-auto flex h-8 items-center gap-1.5 rounded-xl bg-ink px-2.5 text-[0.8125rem] font-semibold">
              <Clock aria-hidden className="size-3.5" strokeWidth={2.4} />
              <span className="inline-block first-letter:uppercase">{request.posted}</span>
            </p>
          )}
        </div>

        <h3 className={`font-extrabold tracking-[-0.03em] text-balance wrap-anywhere ${large ? "text-2xl leading-[1.12] sm:text-4xl" : "text-xl leading-[1.18]"}`}>
          {/* The link covers the whole card, so all of it can be tapped. */}
          <Link href={`/requests/${request.id}`} className="after:absolute after:inset-0 after:rounded-3xl">
            {request.title}
          </Link>
        </h3>
        {/* One bar like a ticket. The link above covers it, so it needs no link of its own. */}
        <div className="mt-3.5 flex items-stretch rounded-2xl bg-white text-sm leading-tight text-ink shadow-[0_10px_22px_-8px_rgb(0_0_0/0.6)]">
          <p className="flex min-w-0 flex-1 items-center gap-2 p-2 pr-1">
            <span aria-hidden className="grid size-9.5 shrink-0 place-items-center rounded-xl bg-tray text-plum">
              <Icon className="size-5" strokeWidth={2.2} />
            </span>
            <span className="min-w-0">
              <span className="block font-bold">{request.category}</span> <span className="block text-[0.8125rem] text-muted">{request.city}</span>
            </span>
          </p>
          <p className="flex shrink-0 items-center gap-2 border-l-2 border-dotted border-ink/20 px-2.5">
            <span className="text-center">
              <span className="block text-xl leading-none font-extrabold tabular-nums">{request.quoteCount}</span>{" "}
              <span className="mt-0.5 block text-xs font-semibold text-muted">{request.quoteCount === 1 ? "quote" : "quotes"}</span>
            </span>
            <ArrowRight aria-hidden className="size-4.5 transition-transform duration-300 ease-out-soft group-hover:translate-x-1" strokeWidth={2.5} />
          </p>
        </div>
      </article>
    </CardTransition>
  );
}
