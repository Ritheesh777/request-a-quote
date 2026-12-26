import { z } from "zod";
import { aed, text } from "../../shared/validation.js";

export const newQuoteSchema = z.object({
  providerName: text("the provider's name", 2, 100),
  amountAed: aed("the price"),
});

export type NewQuote = z.infer<typeof newQuoteSchema>;
