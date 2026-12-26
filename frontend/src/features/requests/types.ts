import type { Quote } from "@/features/quotes/types";

export type Options = { categories: string[]; cities: string[] };

export type QuoteRequest = {
  id: number;
  title: string;
  category: string;
  budgetAed: number;
  city: string;
  createdAt: string;
  quoteCount: number;
};

export type RequestWithQuotes = QuoteRequest & { quotes: Quote[] };
