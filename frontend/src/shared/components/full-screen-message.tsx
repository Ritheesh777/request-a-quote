import type { ReactNode } from "react";
import { HOME_PHOTO } from "@/features/requests/categories";
import { Photo } from "./photo";

export const messageAction =
  "mt-8 flex h-13 w-fit items-center rounded-xl bg-sunrise px-6 font-bold text-ink transition active:scale-[0.98]";

export function FullScreenMessage({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="on-photo px-screen relative isolate grid min-h-svh content-end overflow-hidden bg-ink pb-12 text-white lg:pb-16">
      <Photo photo={HOME_PHOTO} sizes="100vw" className="-z-20 animate-settle" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-plum/50 to-transparent" />
      <div className="animate-fade">
        <h1 className="max-w-3xl text-5xl leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:text-7xl">{title}</h1>
        <p className="mt-5 max-w-lg text-lg text-white/85">{text}</p>
        {children}
      </div>
    </main>
  );
}
