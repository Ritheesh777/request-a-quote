import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { cache, ViewTransition } from "react";
import { QuoteForm } from "@/features/quotes/components/quote-form";
import { QuoteList } from "@/features/quotes/components/quote-list";
import { getRequest } from "@/features/requests/api";
import { requestPhoto } from "@/features/requests/categories";
import { RequestMissing } from "@/features/requests/components/request-missing";
import { Brand } from "@/shared/components/brand";
import { Photo } from "@/shared/components/photo";
import { aed, quoteCountLabel, timeAgo } from "@/shared/format";

type Props = { params: Promise<{ id: string }> };

// The title and the page both need the request. cache() makes that one API call.
const loadRequest = cache(getRequest);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const request = await loadRequest((await params).id);
  return { title: request?.title ?? "Request not found" };
}

export default async function RequestPage({ params }: Props) {
  const request = await loadRequest((await params).id);
  if (!request) return <RequestMissing />;

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className="lg:bg-dusk-wide lg:grid lg:grid-cols-2">
        <ViewTransition name={`request-${request.id}`} share="card" default="none">
          <div className="on-photo relative isolate flex min-h-[62svh] flex-col justify-between gap-16 bg-ink text-white lg:sticky lg:top-0 lg:h-svh lg:bg-transparent">
            {/* On wide screens the photo reaches the white cards and melts into the sunset on the way. */}
            <div className="lg:melt-right absolute inset-0 -z-10 overflow-hidden lg:-right-5">
              <Photo photo={requestPhoto(request)} sizes="(min-width: 1024px) 53vw, 100vw" eager />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink via-plum/25 to-ink/50" />
            </div>
            <header className="px-screen flex items-center justify-between pt-[max(1.25rem,env(safe-area-inset-top))]">
              <Brand />
              <Link
                href="/#requests"
                className="flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold whitespace-nowrap text-ink transition-colors hover:bg-sun sm:px-5"
              >
                <ArrowLeft aria-hidden className="size-4" />
                All requests
              </Link>
            </header>
            <div className="px-screen pb-7 lg:pb-9">
              <p className="font-medium text-white/90">
                {request.category} in {request.city}, posted {timeAgo(request.createdAt)}
              </p>
              <h1 className="mt-3 text-[clamp(2.5rem,4.6vw,5.5rem)] leading-[1.02] font-extrabold tracking-[-0.045em] text-balance wrap-anywhere">
                {request.title}
              </h1>
            </div>
          </div>
        </ViewTransition>

        <main className="bg-dusk relative flex flex-col gap-3 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:gap-4 sm:p-5 lg:min-h-svh lg:bg-none">
          <section aria-labelledby="quotes-heading" className="flex flex-1 flex-col rounded-3xl bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h2 id="quotes-heading" className="text-[1.75rem] leading-tight font-extrabold tracking-[-0.04em] sm:text-3xl">
                {quoteCountLabel(request.quoteCount)}
              </h2>
              <p className="flex items-center gap-2.5 text-sm font-semibold whitespace-nowrap text-muted sm:text-base">
                Your budget{" "}
                <strong className="rounded-xl bg-ink px-3 py-1.5 text-base font-extrabold tracking-[-0.02em] text-white tabular-nums sm:text-lg">
                  {aed(request.budgetAed)}
                </strong>
              </p>
            </div>
            {request.quotes.length === 0 ? (
              <p className="-mx-2.5 -mb-2 grid min-h-40 flex-1 place-items-center rounded-3xl bg-tray px-6 inset-shadow-tray text-center text-lg font-semibold">
                Quotes will appear here, with the lowest price first.
              </p>
            ) : (
              <QuoteList
                budget={request.budgetAed}
                quotes={request.quotes.map((quote) => ({ ...quote, sent: timeAgo(quote.createdAt) }))}
              />
            )}
          </section>
          <section aria-labelledby="quote-form-heading" className="rounded-3xl bg-white p-5 sm:p-6">
            <h2 id="quote-form-heading" className="mb-4 text-2xl font-extrabold tracking-[-0.03em]">
              Add a quote
            </h2>
            <QuoteForm requestId={request.id} />
          </section>
        </main>
      </div>
    </ViewTransition>
  );
}
