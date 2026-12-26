import "server-only";
import { cache } from "react";
import { find, get } from "@/shared/api-client";
import type { Options, QuoteRequest, RequestWithQuotes } from "./types";

export const getOptions = () => get<Options>("/api/options");

// The heading and the list both need the requests. cache() makes that one API call.
export const getRequests = cache((category?: string) =>
  get<QuoteRequest[]>(`/api/requests${category ? `?${new URLSearchParams({ category })}` : ""}`),
);

export const getRequest = (id: string) => find<RequestWithQuotes>(`/api/requests/${encodeURIComponent(id)}`);
