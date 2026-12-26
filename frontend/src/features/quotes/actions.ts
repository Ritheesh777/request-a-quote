"use server";

import { revalidatePath } from "next/cache";
import { save } from "@/shared/api-client";
import { parseAmount } from "@/shared/format";

export async function addQuote(requestId: number, form: FormData) {
  const result = await save(`/api/requests/${Number(requestId)}/quotes`, {
    providerName: form.get("providerName"),
    amountAed: parseAmount(form.get("amountAed")),
  });
  if (result.ok) revalidatePath("/", "layout");
  return result;
}
