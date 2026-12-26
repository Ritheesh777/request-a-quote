"use client";

import { ArrowRight, MapPin, PencilLine } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AmountField, FieldTray, FormMessage, formHeading, SelectField, SubmitButton, TextField } from "@/shared/components/fields";
import { useSaveForm } from "@/shared/hooks/use-save-form";
import { addRequest } from "../actions";
import { categoryLook } from "../categories";
import type { Options } from "../types";
import { CategoryPicker } from "./category-picker";

type Props = Options & { category: string | null; onCategoryChange: (category: string | null) => void };

export function RequestForm({ categories, cities, category, onCategoryChange }: Props) {
  const router = useRouter();
  const activeFilter = useSearchParams().get("category");

  const { formProps, pending, savedId, errorMessage, fieldErrors } = useSaveForm(addRequest, (form) => {
    onCategoryChange(null);
    // If the current filter would hide the new request, go back to the full list.
    if (activeFilter && activeFilter !== form.get("category")) router.push("/", { scroll: false });
  });

  return (
    <form {...formProps} className="flex min-w-0 flex-1 flex-col gap-5">
      <CategoryPicker categories={categories} value={category} onChange={onCategoryChange} error={fieldErrors.category} />
      <div>
        <h2 className={formHeading}>Tell us the details</h2>
        <FieldTray>
          <TextField
            name="title"
            label="Describe it in a few words"
            Icon={PencilLine}
            placeholder={categoryLook(category ?? "").example}
            error={fieldErrors.title}
            wide
          />
          <AmountField name="budgetAed" label="Your budget" placeholder="250" error={fieldErrors.budgetAed} />
          <SelectField name="city" label="City" Icon={MapPin} prompt="Choose a city" options={cities} error={fieldErrors.city} />
        </FieldTray>
      </div>
      <SubmitButton pending={pending}>Request quotes</SubmitButton>
      <FormMessage
        error={errorMessage}
        success={
          savedId && (
            <>
              Your request is live.
              <Link
                href={`/requests/${savedId}`}
                className="ml-auto flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-ink px-4 font-bold text-white transition-colors hover:bg-plum"
              >
                View request
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </>
          )
        }
      />
    </form>
  );
}
