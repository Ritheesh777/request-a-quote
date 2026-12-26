import { Router } from "express";
import { CATEGORIES, CITIES } from "./options.data.js";

export function optionRoutes() {
  const router = Router();
  router.get("/", (_req, res) => {
    res.json({ data: { categories: CATEGORIES, cities: CITIES } });
  });
  return router;
}
