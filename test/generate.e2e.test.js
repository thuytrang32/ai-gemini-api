import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../src/index.js";

describe("generate e2e", () => {
  it("should fail without GOOGLE_API_KEY", async () => {
    const res = await request(app)
      .post("/generate")
      .send({ prompt: "Hello" });

    expect(res.status).toBe(500);
    expect(res.body.error).toContain("Missing GOOGLE_API_KEY");
  });
});
