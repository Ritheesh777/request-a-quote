import type { Db } from "@quote/database";
import { Router } from "express";
import { parseRequestId } from "../../shared/validation.js";
import { newQuoteSchema } from "./quotes.schema.js";
import { addQuote } from "./quotes.service.js";

export function quoteRoutes(db: Db) {
  const router = Router();

  router.post("/:id/quotes", async (req, res) => {
    const requestId = parseRequestId(req.params.id);
    const data = newQuoteSchema.parse(req.body ?? {});
    res.status(201).json({ data: await addQuote(db, requestId, data) });
  });

  return router;
}
