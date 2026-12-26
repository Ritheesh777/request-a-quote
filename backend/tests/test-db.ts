import { config } from "dotenv";

config({ path: "../.env", quiet: true });

/** Tests delete all rows, so refuse any database not clearly named as a test one. */
export function testDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;
  if (!url || !new URL(url).pathname.endsWith("_test")) {
    throw new Error("Set TEST_DATABASE_URL to a database whose name ends in _test.");
  }
  return url;
}
