"use client";

import { Store } from "lucide-react";
import { AmountField, FieldTray, FormMessage, SubmitButton, TextField } from "@/shared/components/fields";
import { useSaveForm } from "@/shared/hooks/use-save-form";
import { addQuote } from "../actions";

export function QuoteForm({ requestId }: { requestId: number }) {
  const { formProps, pending, savedId, errorMessage, fieldErrors } = useSaveForm((form) => addQuote(requestId, form));

  return (
    <form {...formProps} className="space-y-5">
      <FieldTray>
        <TextField name="providerName" label="Provider name" Icon={Store} placeholder="Sample Services" error={fieldErrors.providerName} />
        <AmountField name="amountAed" label="Price" placeholder="250" error={fieldErrors.amountAed} />
      </FieldTray>
      <SubmitButton pending={pending}>Add quote</SubmitButton>
      <FormMessage error={errorMessage} success={savedId && "Quote added."} />
    </form>
  );
}
