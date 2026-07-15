const { computeSummary } = require("./summary");

describe("computeSummary", () => {
  it("returns zeroed totals for an empty contract list", () => {
    const summary = computeSummary([]);
    expect(summary.totalContracts).toBe(0);
    expect(summary.totalAnnualValue).toBe(0);
    expect(summary.byCategory).toEqual({});
  });

  it("sums annual value and counts contracts", () => {
    const summary = computeSummary([
      { vendor: "A", category: "Software", annualValue: 100, status: "active" },
      { vendor: "B", category: "Software", annualValue: 200, status: "active" },
    ]);
    expect(summary.totalContracts).toBe(2);
    expect(summary.totalAnnualValue).toBe(300);
  });

  it("groups totals by status", () => {
    const summary = computeSummary([
      { vendor: "A", category: "Software", annualValue: 100, status: "active" },
      { vendor: "B", category: "Software", annualValue: 100, status: "expired" },
      { vendor: "C", category: "Software", annualValue: 100, status: "expiring_soon" },
    ]);
    expect(summary.byStatus).toEqual({ active: 1, expired: 1, expiring_soon: 1 });
  });

  it("groups count and value by category", () => {
    const summary = computeSummary([
      { vendor: "A", category: "Facilities", annualValue: 100, status: "active" },
      { vendor: "B", category: "Facilities", annualValue: 50, status: "active" },
      { vendor: "C", category: "Insurance", annualValue: 400, status: "active" },
    ]);
    expect(summary.byCategory.Facilities).toEqual({ count: 2, totalValue: 150 });
    expect(summary.byCategory.Insurance).toEqual({ count: 1, totalValue: 400 });
  });

  it("does not include any renewal-date aggregation (the known gap this demo targets)", () => {
    const summary = computeSummary([
      { vendor: "A", category: "Software", annualValue: 100, status: "active", renewalDate: "2026-01-01" },
    ]);
    expect(summary.nextRenewalDate).toBeUndefined();
    expect(summary.renewalsDueSoon).toBeUndefined();
  });
});
