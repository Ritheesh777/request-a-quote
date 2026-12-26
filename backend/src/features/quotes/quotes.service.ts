import { type Db, isMissingParent } from "@quote/database";
import { NotFoundError } from "../../shared/errors.js";
import type { NewQuote } from "./quotes.schema.js";

export async function addQuote(db: Db, requestId: number, data: NewQuote) {
  try {
    return await db.quote.create({ data: { ...data, requestId } });
  } catch (err) {
    if (isMissingParent(err)) throw new NotFoundError("This request does not exist.");
    throw err;
  }
}
