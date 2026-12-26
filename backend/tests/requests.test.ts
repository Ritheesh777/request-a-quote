import { createDb } from "@quote/database";
import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../src/create-app.js";
import { testDatabaseUrl } from "./test-db.js";

const db = createDb(testDatabaseUrl());
const api = request(createApp(db));

const valid = { title: "Deep clean a studio flat", category: "Cleaning", budgetAed: 300, city: "Dubai" };

beforeEach(() => db.request.deleteMany());
afterAll(() => db.$disconnect());

describe("adding a request", () => {
  it("saves it and returns it with no quotes yet", async () => {
    const res = await api.post("/api/requests").send({ ...valid, title: "  Deep clean a studio flat  " });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ ...valid, quoteCount: 0 });
    expect(await db.request.count()).toBe(1);
  });

  it("explains every wrong field and saves nothing", async () => {
    const res = await api.post("/api/requests").send({ title: " ", category: "Dentist", budgetAed: -5 });

    expect(res.status).toBe(400);
    expect(res.body.error.fields).toEqual({
      title: "Enter a title.",
      category: "Choose a category.",
      budgetAed: "Enter an amount of at least AED 1.",
      city: "Choose a city.",
    });
    expect(await db.request.count()).toBe(0);
  });

  it.each([
    ["text", "300"],
    ["a decimal", 99.5],
    ["too large", 1_000_001],
    ["missing", undefined],
  ])("rejects a budget that is %s", async (_case, budgetAed) => {
    const res = await api.post("/api/requests").send({ ...valid, budgetAed });

    expect(res.status).toBe(400);
    expect(Object.keys(res.body.error.fields)).toEqual(["budgetAed"]);
  });

  it("rejects a body that is not valid JSON", async () => {
    const res = await api.post("/api/requests").type("json").send("{ nope");

    expect(res.status).toBe(400);
    expect(res.body.error.message).toBe("The request body is not valid JSON.");
  });
});

describe("listing requests", () => {
  it("shows the newest first, each with its own number of quotes", async () => {
    const quote = { providerName: "Sample Co", amountAed: 250 };
    await db.request.create({
      data: { ...valid, title: "Older", createdAt: new Date("2026-01-01"), quotes: { create: [quote, quote] } },
    });
    await db.request.create({ data: { ...valid, title: "Newer", createdAt: new Date("2026-01-02") } });

    const res = await api.get("/api/requests");

    expect(res.status).toBe(200);
    expect(res.body.data.map((r: any) => [r.title, r.quoteCount])).toEqual([["Newer", 0], ["Older", 2]]);
  });

  it("filters by category", async () => {
    await db.request.createMany({ data: [valid, { ...valid, title: "Fix a tap", category: "Plumbing" }] });

    const res = await api.get("/api/requests").query({ category: "Plumbing" });

    expect(res.body.data.map((r: any) => r.title)).toEqual(["Fix a tap"]);
  });

  it("rejects an unknown category instead of returning an empty list", async () => {
    const res = await api.get("/api/requests").query({ category: "Dentist" });

    expect(res.status).toBe(400);
  });
});
