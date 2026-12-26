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

describe("quotes", () => {
  it("adds a quote, raises the count, and lists the cheapest first", async () => {
    const { id } = await db.request.create({ data: valid });
    await api.post(`/api/requests/${id}/quotes`).send({ providerName: "Sample Co", amountAed: 280 }).expect(201);
    await api.post(`/api/requests/${id}/quotes`).send({ providerName: "Demo Ltd", amountAed: 240 }).expect(201);

    const res = await api.get(`/api/requests/${id}`);

    expect(res.body.data.quoteCount).toBe(2);
    expect(res.body.data.quotes.map((q: any) => q.amountAed)).toEqual([240, 280]);
  });

  it.each(["999999", "abc", "99999999999"])("returns 404 for a request id that does not exist: %s", async (id) => {
    await api.get(`/api/requests/${id}`).expect(404);
    await api.post(`/api/requests/${id}/quotes`).send({ providerName: "Sample Co", amountAed: 280 }).expect(404);
  });
});
