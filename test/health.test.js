import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../src/index.js";

describe("health", () => {
  it("should return ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
