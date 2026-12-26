import type { Db } from "@quote/database";
import express from "express";
import { healthRoutes } from "./features/health/health.routes.js";
import { optionRoutes } from "./features/options/options.routes.js";
import { quoteRoutes } from "./features/quotes/quotes.routes.js";
import { requestRoutes } from "./features/requests/requests.routes.js";
import { errorHandler, unknownRoute } from "./shared/errors.js";

/** Builds the app without starting it, so tests can use it with their own database. */
export function createApp(db: Db) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));

  app.use("/health", healthRoutes(db));
  app.use("/api/options", optionRoutes());
  app.use("/api/requests", requestRoutes(db), quoteRoutes(db));

  app.use(unknownRoute);
  app.use(errorHandler);
  return app;
}
