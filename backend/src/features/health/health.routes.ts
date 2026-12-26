import type { Db } from "@quote/database";
import { Router } from "express";

export function healthRoutes(db: Db) {
  const router = Router();
  router.get("/", async (_req, res) => {
    await db.$queryRaw`SELECT 1`;
    res.json({ status: "ok" });
  });
  return router;
}
