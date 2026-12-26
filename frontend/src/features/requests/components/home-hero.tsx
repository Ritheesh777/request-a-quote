"use client";

import { Fragment, type ReactNode, useState } from "react";
import { Brand } from "@/shared/components/brand";
import { Photo, type PhotoSource } from "@/shared/components/photo";
import { categoryLook, HOME_PHOTO } from "../categories";
import type { Options } from "../types";
import { RequestForm } from "./request-form";

/** The opening screen. Choosing a category in the form fades the background to a photo of that job. `children` go under the headline. */
export function HomeHero({ children, ...options }: Options & { children: ReactNode }) {
  const [category, setCategory] = useState<string | null>(null);
  // A photo is added the first time it is needed and then kept, so nothing loads before it is wanted.
  const [seen, setSeen] = useState<string[]>([]);

  function choose(next: string | null) {
    setCategory(next);
    if (next && !seen.includes(next)) setSeen([...seen, next]);
  }

  return (
    <div className="relative isolate flex flex-col overflow-hidden bg-ink lg:min-h-svh">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo photo={HOME_PHOTO} sizes="100vw" eager className="animate-settle" />
        {seen.map((name) => (
          <Backdrop key={name} photo={categoryLook(name).photos[0]} visible={name === category} />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/15 to-ink/45" />
      </div>

      <div className="grid flex-1 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_min(38rem,46vw)]">
        <div className="on-photo px-screen flex flex-col justify-between gap-24 pt-[max(1.25rem,env(safe-area-inset-top))] pb-7 text-white sm:gap-40 lg:py-9">
          <header>
            <Brand />
          </header>
          <div>
            <h1 className="text-[clamp(3rem,6.4vw,8rem)] leading-[0.98] font-extrabold tracking-[-0.05em]">
              {["Every", "job", "at", "home,"].map((word, index) => (
                <Fragment key={word}>
                  <span className="inline-block animate-fade" style={{ animationDelay: `${index * 70}ms` }}>
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
              <span className="inline-block animate-fade pr-1 pb-[0.12em] text-sunrise [animation-delay:320ms]">quoted.</span>
            </h1>
            <p className="mt-3 max-w-xl animate-fade text-lg text-pretty font-medium text-white/90 [animation-delay:420ms] lg:text-xl">
              Post what you need and compare prices from providers across the UAE.
            </p>
            <div className="mt-6 animate-fade [animation-delay:500ms]">{children}</div>
          </div>
        </div>
        <section
          aria-label="Request a quote"
          className="mx-3 mb-3 flex animate-fade rounded-3xl bg-white p-5 shadow-card [animation-delay:180ms] sm:mx-5 sm:mb-5 sm:p-6 lg:my-5 lg:mr-5 lg:ml-0"
        >
          <RequestForm {...options} category={category} onCategoryChange={choose} />
        </section>
      </div>
    </div>
  );
}

function Backdrop({ photo, visible }: { photo: PhotoSource; visible: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      onLoad={() => setLoaded(true)}
      className={`absolute inset-0 transition-[opacity,transform] duration-1000 ease-out-soft ${visible && loaded ? "" : "scale-106 opacity-0"}`}
    >
      <Photo photo={photo} sizes="100vw" />
    </div>
  );
}
