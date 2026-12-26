import type { Db } from "@quote/database";
import { NotFoundError } from "../../shared/errors.js";
import type { NewRequest } from "./requests.schema.js";

const withQuoteCount = { _count: { select: { quotes: true } } } as const;

/** Turns Prisma's nested _count into a plain quoteCount. */
function toResponse<T extends { _count: { quotes: number } }>({ _count, ...request }: T) {
  return { ...request, quoteCount: _count.quotes };
}

export async function listRequests(db: Db, category?: string) {
  const requests = await db.request.findMany({
    where: { category },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: withQuoteCount,
  });
  return requests.map(toResponse);
}

export async function addRequest(db: Db, data: NewRequest) {
  return toResponse(await db.request.create({ data, include: withQuoteCount }));
}

/** One request with its quotes, cheapest first. */
export async function getRequest(db: Db, id: number) {
  const request = await db.request.findUnique({
    where: { id },
    include: { ...withQuoteCount, quotes: { orderBy: [{ amountAed: "asc" }, { id: "asc" }] } },
  });
  if (!request) throw new NotFoundError("This request does not exist.");
  return toResponse(request);
}
