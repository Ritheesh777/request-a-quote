"use server";

import { revalidatePath } from "next/cache";
import { save } from "@/shared/api-client";
import { parseAmount } from "@/shared/format";

/** Passes the form on as it is. The backend holds the rules and returns a message for each field. */
export async function addRequest(form: FormData) {
  const result = await save("/api/requests", {
    title: form.get("title"),
    category: form.get("category"),
    budgetAed: parseAmount(form.get("budgetAed")),
    city: form.get("city"),
  });
  if (result.ok) revalidatePath("/");
  return result;
}
