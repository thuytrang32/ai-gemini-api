import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../src/index.js";

describe("generate e2e", () => {
  it("works with key, fails without key", async () => {
    const res = await request(app).post("/generate").send({ prompt: "Hello" });

    if (process.env.GOOGLE_API_KEY) {
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("text");
    } else {
      expect(res.status).toBe(500);
      expect(res.body.error).toContain("Missing GOOGLE_API_KEY");
    }
  });
});
