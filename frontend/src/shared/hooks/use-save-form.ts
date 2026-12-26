"use client";

import { type FormEvent, useEffect, useRef, useState, useTransition } from "react";
import type { FieldErrors, SaveResult } from "@/shared/api-client";

/** Shared behaviour of both forms: send, show errors by field, keep what was typed if saving fails. */
export function useSaveForm(
  action: (form: FormData) => Promise<SaveResult>,
  onSaved?: (form: FormData) => void,
) {
  const formRef = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<SaveResult | null>(null);
  // Fields changed since the last save. Their old error no longer applies.
  const [edited, setEdited] = useState<string[]>([]);
  const [pending, startTransition] = useTransition();

  // After a failed save, move the keyboard to the first field that needs fixing.
  // After a good one, make sure the message can be seen.
  useEffect(() => {
    if (result?.ok) formRef.current?.querySelector("[aria-live]")?.scrollIntoView({ block: "nearest" });
    else if (result) {
      const field = formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]");
      field?.focus({ preventScroll: true });
      // Scrolls smoothly, and only if the field is off the screen.
      (field?.closest("label") ?? field)?.scrollIntoView({ block: "nearest" });
    }
  }, [result]);

  function onChange(event: FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement;
    setEdited((names) => (names.includes(name) ? names : [...names, name]));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    startTransition(async () => {
      let next: SaveResult;
      try {
        next = await action(form);
      } catch {
        next = { ok: false, message: "The connection was lost. Check the list before trying again.", fields: {} };
      }
      setResult(next);
      setEdited([]);
      if (next.ok) {
        formRef.current?.reset();
        onSaved?.(form);
      }
    });
  }

  const failed = result && !result.ok ? result : null;
  const openErrors = Object.entries(failed?.fields ?? {}).filter(([name]) => !edited.includes(name));
  const allFixed = openErrors.length === 0 && Object.keys(failed?.fields ?? {}).length > 0;

  return {
    formProps: { ref: formRef, onSubmit, onChange, noValidate: true },
    pending,
    savedId: result?.ok ? result.id : null,
    errorMessage: failed && !allFixed ? failed.message : null,
    fieldErrors: Object.fromEntries(openErrors) as FieldErrors,
  };
}
