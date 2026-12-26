import { execFileSync } from "node:child_process";
import { testDatabaseUrl } from "./test-db.js";

/** Creates the test database if needed and applies the real migrations to it. */
export default function setup() {
  execFileSync("npx", ["prisma", "migrate", "deploy"], {
    cwd: "../database",
    env: { ...process.env, DATABASE_URL: testDatabaseUrl() },
    stdio: ["ignore", "ignore", "inherit"],
  });
}
