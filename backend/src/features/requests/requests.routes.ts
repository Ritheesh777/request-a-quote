import type { Db } from "@quote/database";
import { Router } from "express";
import { parseRequestId } from "../../shared/validation.js";
import { listQuerySchema, newRequestSchema } from "./requests.schema.js";
import { addRequest, getRequest, listRequests } from "./requests.service.js";

export function requestRoutes(db: Db) {
  const router = Router();

  router.get("/", async (req, res) => {
    const { category } = listQuerySchema.parse(req.query);
    res.json({ data: await listRequests(db, category) });
  });

  router.post("/", async (req, res) => {
    const data = newRequestSchema.parse(req.body ?? {});
    res.status(201).json({ data: await addRequest(db, data) });
  });

  router.get("/:id", async (req, res) => {
    res.json({ data: await getRequest(db, parseRequestId(req.params.id)) });
  });

  return router;
}
