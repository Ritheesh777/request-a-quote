import { ViewTransition } from "react";
import { getOptions } from "@/features/requests/api";
import { CategoryFilter } from "@/features/requests/components/category-filter";
import { HomeHero } from "@/features/requests/components/home-hero";
import { OpenRequestsButton } from "@/features/requests/components/open-requests-button";
import { RequestList, RequestSummary } from "@/features/requests/components/request-list";
import { CrossFade } from "@/shared/components/cross-fade";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const [{ category: wanted }, options] = await Promise.all([searchParams, getOptions()]);
  // An unknown category in the address bar shows the full list.
  const category = options.categories.find((c) => c === wanted);

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <HomeHero {...options}>
        <OpenRequestsButton />
      </HomeHero>
      <main id="requests" className="px-screen relative isolate pt-10 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:pt-12 lg:pb-9">
        {/* The sunset stays still while the list scrolls or changes height. */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="bg-dusk sticky top-0 h-lvh max-h-full" />
          <div className="melt-down absolute inset-x-0 top-0 h-88 max-h-full" />
        </div>
        <CrossFade id={category ?? "All"} text>
          <div className="text-white">
            <RequestSummary category={category} />
          </div>
        </CrossFade>
        <div className="sticky top-3 z-20 mt-5 lg:mt-6">
          <CategoryFilter categories={options.categories} active={category} />
        </div>
        <div id="request-list" className="mt-4">
          <CrossFade id={category ?? "All"} startBelow="category-filter">
            <RequestList category={category} />
          </CrossFade>
        </div>
      </main>
    </ViewTransition>
  );
}
