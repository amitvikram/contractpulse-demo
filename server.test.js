const request = require("supertest");
const { createApp } = require("./server");

const app = createApp();

describe("GET /api/contracts", () => {
  it("returns the seeded contract list", async () => {
    const res = await request(app).get("/api/contracts");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("vendor");
  });
});

describe("GET /api/summary", () => {
  it("returns aggregated totals consistent with the contract list", async () => {
    const [contractsRes, summaryRes] = await Promise.all([
      request(app).get("/api/contracts"),
      request(app).get("/api/summary"),
    ]);
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body.totalContracts).toBe(contractsRes.body.length);
    const expectedTotal = contractsRes.body.reduce((sum, c) => sum + c.annualValue, 0);
    expect(summaryRes.body.totalAnnualValue).toBe(expectedTotal);
  });

  it("does not yet expose renewal-date info (the gap the demo change request fills)", async () => {
    const res = await request(app).get("/api/summary");
    expect(res.body.nextRenewalDate).toBeUndefined();
  });
});
