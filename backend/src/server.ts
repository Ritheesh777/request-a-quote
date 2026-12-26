import { createDb } from "@quote/database";
import { config } from "dotenv";
import { createApp } from "./create-app.js";

config({ path: "../.env", quiet: true });

const port = Number(process.env.PORT ?? 4000);
const db = createDb(process.env.DATABASE_URL);

const server = createApp(db).listen(port, (err) => {
  if (err) throw err;
  console.log(`API ready on http://localhost:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close(() => void db.$disconnect().then(() => process.exit(0)));
    server.closeIdleConnections();
  });
}
