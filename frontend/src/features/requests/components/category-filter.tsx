"use client";

import { LayoutGrid } from "lucide-react";
import Link, { useLinkStatus } from "next/link";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { categoryLook } from "../categories";

export function CategoryFilter({ categories, active }: { categories: string[]; active?: string }) {
  const items = [
    { label: "All", value: undefined, Icon: LayoutGrid },
    ...categories.map((c) => ({ label: c, value: c, Icon: categoryLook(c).Icon })),
  ];

  const navRef = useRef<HTMLElement>(null);
  const previous = useRef({ active, left: 0, width: 0 });

  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = nav?.querySelector<HTMLElement>("[data-pill]");
    if (!nav || !pill) return;
    const before = previous.current;
    const { offsetLeft: left, offsetWidth: width } = pill.closest("li")!;
    previous.current = { active, left, width };
    if (before.active === active) return;

    // The highlight slides sideways from the old category to the new one.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pill.animate(
        { transform: [`translateX(${before.left - left}px) scaleX(${before.width / width})`, "none"] },
        { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
  }, [active]);

  return (
    <>
      {/* A swipeable row on small screens. On large screens the items share the full width. */}
      <nav id="category-filter" ref={navRef} aria-label="Filter by category" className="overflow-x-auto rounded-2xl bg-white p-1.5 shadow-lg shadow-ink/20 [scrollbar-width:none]">
        <ul className="relative flex w-max min-w-full gap-1.5">
          {items.map(({ label, value, Icon }) => {
            const isActive = value === active;
            return (
              <li key={label} className="flex-auto">
                <Link
                  href={value ? { pathname: "/", query: { category: value } } : "/"}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex h-12 items-center justify-center rounded-xl border px-3.5 font-bold transition-colors ${isActive ? "border-transparent text-white" : "border-line bg-field text-ink hover:border-plum/40 hover:bg-[#e9e2f7]"}`}
                >
                  {isActive && <span data-pill className="absolute -inset-px origin-left rounded-xl bg-linear-to-r from-plum to-rose" />}
                  <Label>
                    <Icon aria-hidden className="size-4.5" />
                    {label}
                  </Label>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

function Label({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();
  return <span className={`relative flex items-center gap-2 ${pending ? "animate-pulse" : ""}`}>{children}</span>;
}
