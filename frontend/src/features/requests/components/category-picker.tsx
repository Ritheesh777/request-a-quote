"use client";

import { Check } from "lucide-react";
import { FieldError, formHeading, tray } from "@/shared/components/fields";
import { Photo } from "@/shared/components/photo";
import { categoryLook } from "../categories";

type Props = { categories: string[]; value: string | null; onChange: (category: string) => void; error?: string };

/** Seven tiles fill two rows: four and three when there is room, three and four on phones. The narrowest phones get three rows. */
const tileWidth =
  "col-span-4 nth-[n+4]:col-span-6 @xs:nth-[n+4]:col-span-3 @lg:col-span-3 @lg:nth-[n+4]:col-span-3 @lg:nth-[n+5]:col-span-4";

/** A photo tile for each category, built on radio buttons so it works with a keyboard and a screen reader. */
export function CategoryPicker({ categories, value, onChange, error }: Props) {
  return (
    <fieldset className="@container flex min-w-0 flex-1 flex-col" aria-describedby={error ? "category-error" : undefined}>
      <legend className={formHeading}>What kind of job is it?</legend>
      <div className={`${tray} grid flex-1 auto-rows-fr grid-cols-12`}>
        {categories.map((category, index) => {
          const { Icon, photos } = categoryLook(category);
          return (
            <label
              key={category}
              className={`${tileWidth} group relative isolate flex min-h-32 scroll-my-24 cursor-pointer items-end rounded-2xl p-1 shadow-raised transition-transform duration-300 ease-out-soft hover:-translate-y-0.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink sm:min-h-40 lg:min-h-24 @lg:p-1.5`}
            >
              <input
                type="radio"
                name="category"
                value={category}
                checked={value === category}
                onChange={() => onChange(category)}
                aria-invalid={error && index === 0 ? true : undefined}
                className="sr-only"
              />
              <span aria-hidden className="absolute inset-0 -z-10 overflow-hidden rounded-2xl bg-ink">
                <Photo
                  photo={photos[0]}
                  sizes="(min-width: 64rem) 16vw, (min-width: 40rem) 32vw, 48vw"
                  className="transition-transform duration-500 ease-out-soft group-hover:scale-106 group-has-checked:scale-106"
                />
              </span>
              {/* The border, glow and label colour are always there and only fade in, which is cheap to draw. */}
              <span
                aria-hidden
                className="absolute inset-0 rounded-2xl opacity-0 shadow-glow ring-3 ring-coral transition-opacity duration-300 group-has-checked:opacity-100"
              />
              <span className="relative flex h-8 w-full items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-white shadow-raised @lg:h-9">
                <span aria-hidden className="absolute inset-0 bg-sunrise opacity-0 transition-opacity duration-300 group-has-checked:opacity-100" />
                <Icon aria-hidden className="relative hidden size-4 shrink-0 @lg:block" strokeWidth={2.2} />
                <span className="relative text-xs font-bold whitespace-nowrap @lg:text-sm">{category}</span>
              </span>
              {value === category && (
                <span className="absolute top-2 right-2 grid size-6.5 animate-pop place-items-center rounded-full bg-sunrise shadow-raised ring-2 ring-white">
                  <Check aria-hidden className="size-4" strokeWidth={3.5} />
                </span>
              )}
            </label>
          );
        })}
      </div>
      <FieldError name="category" error={error} />
    </fieldset>
  );
}
