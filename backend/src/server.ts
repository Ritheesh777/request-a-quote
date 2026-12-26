import { createDb } from "@quote/database";
import { config } from "dotenv";
import type { Express } from "express";
import { createApp } from "./create-app.js";

config({ path: "../.env", quiet: true });

const port = Number(process.env.PORT ?? 4000);
const db = createDb(process.env.DATABASE_URL);
const app: Express = createApp(db);

const server = app.listen(port, (err) => {
  if (err) throw err;
  console.log(`API ready on http://localhost:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close(() => void db.$disconnect().then(() => process.exit(0)));
    server.closeIdleConnections();
  });
}
