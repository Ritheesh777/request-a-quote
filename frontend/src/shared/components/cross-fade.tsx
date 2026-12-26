"use client";

import { createContext, type ReactNode, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

type Layer = { key: number; id: string; children: ReactNode };
type Props = {
  id: string;
  children: ReactNode;
  /** For text: the new content also fades in, so the two are never readable at once. */
  text?: boolean;
  /** Id of a sticky bar. If the page is scrolled past it, new content starts right below the bar. */
  startBelow?: string;
};

const ArrivingContext = createContext(false);

/** True inside new content while the old content is still on the page. */
export const useArriving = () => useContext(ArrivingContext);

/** Resolves when the photos on screen are ready to show, or after a short wait on a slow connection. */
function photosReady(container: HTMLElement) {
  const onScreen = [...container.querySelectorAll("img")].filter((img) => {
    const { top, bottom } = img.getBoundingClientRect();
    return bottom > 0 && top < window.innerHeight;
  });
  const ready = Promise.allSettled(onScreen.map((img) => img.decode()));
  return Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 1200))]);
}

/** When `id` changes, the old content stays on top until the new photos are ready, then melts into the new content. */
export function CrossFade({ id, children, text = false, startBelow }: Props) {
  const [current, setCurrent] = useState<Layer>({ key: 0, id, children });
  const [leaving, setLeaving] = useState<Layer | null>(null);
  if (current.id !== id) {
    setLeaving(current);
    setCurrent({ key: current.key + 1, id, children });
  } else if (current.children !== children) {
    setCurrent({ ...current, children });
  }

  const newRef = useRef<HTMLDivElement>(null);
  const oldRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    const remember = () => {
      scrollY.current = window.scrollY;
    };
    remember();
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, []);

  const leavingKey = leaving?.key;
  useLayoutEffect(() => {
    const [next, old] = [newRef.current, oldRef.current];
    if (leavingKey === undefined || !next || !old) return;

    const bar = startBelow ? document.getElementById(startBelow) : null;
    if (bar) {
      const gap = 16;
      const hidden = next.getBoundingClientRect().top - bar.getBoundingClientRect().bottom - gap;
      if (hidden < 0) window.scrollBy({ top: hidden, behavior: "instant" });
      // Keep the old content exactly where the visitor last saw it.
      old.style.top = `${window.scrollY - scrollY.current}px`;
      scrollY.current = window.scrollY;
    }

    let cancelled = false;
    const animations: Animation[] = [];
    const fade = async () => {
      if (!text) await photosReady(next);
      if (cancelled) return;
      const timing = { duration: 500, easing: "ease-in-out", fill: "forwards" } as const;
      animations.push(old.animate({ opacity: [1, 0] }, timing));
      if (text) animations.push(next.animate({ opacity: [0, 1] }, timing));
      await Promise.allSettled(animations.map((animation) => animation.finished));
      if (!cancelled) setLeaving(null);
    };
    void fade();
    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
      old.style.top = "";
    };
  }, [leavingKey, startBelow, text]);

  const layers = leaving ? [leaving, current] : [current];
  return (
    <div className="relative overflow-clip">
      {layers.map((layer) => {
        const isLeaving = layer === leaving;
        return (
          <div
            key={layer.key}
            ref={isLeaving ? oldRef : newRef}
            inert={isLeaving}
            className={isLeaving ? "absolute inset-x-0 top-0 z-10" : undefined}
          >
            <ArrivingContext value={leaving !== null && !isLeaving}>{layer.children}</ArrivingContext>
          </div>
        );
      })}
    </div>
  );
}
