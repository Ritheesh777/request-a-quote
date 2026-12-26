import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: "../.env", quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx seed/seed.ts",
  },
  // Not env(): `prisma generate` runs on install, before .env exists.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
