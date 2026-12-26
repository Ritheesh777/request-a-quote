import { config } from "dotenv";
import { createDb } from "../src/index.js";
import { samples } from "./sample-data.js";

config({ path: "../.env", quiet: true });

const db = createDb(process.env.DATABASE_URL);
const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000);

try {
  // Never overwrite existing data: running the seed twice is safe.
  if ((await db.request.count()) > 0) {
    console.log("The database already has requests. Nothing added.");
  } else {
    for (const { quotes, hours, ...request } of samples) {
      await db.request.create({
        data: {
          ...request,
          createdAt: hoursAgo(hours),
          quotes: { create: quotes.map(([providerName, amountAed]) => ({ providerName, amountAed, createdAt: hoursAgo(hours / 2) })) },
        },
      });
    }
    console.log(`Added ${samples.length} sample requests.`);
  }
} finally {
  await db.$disconnect();
}
