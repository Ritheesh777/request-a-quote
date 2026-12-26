import { z } from "zod";
import { aed, text } from "../../shared/validation.js";
import { CATEGORIES, CITIES } from "../options/options.data.js";

export const newRequestSchema = z.object({
  title: text("a title", 5, 100),
  category: z.enum(CATEGORIES, { error: "Choose a category." }),
  budgetAed: aed("your budget"),
  city: z.enum(CITIES, { error: "Choose a city." }),
});

export const listQuerySchema = z.object({
  category: z
    .enum(CATEGORIES, { error: `Unknown category. Use one of: ${CATEGORIES.join(", ")}.` })
    .optional(),
});

export type NewRequest = z.infer<typeof newRequestSchema>;
