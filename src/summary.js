/**
 * Aggregates the vendor contract list into the numbers the ops dashboard's summary cards show.
 *
 * Deliberately does NOT surface anything about renewal dates yet — that's the known gap this
 * repo is meant to demo a change request against (see README).
 */
function computeSummary(contracts) {
  const summary = {
    totalContracts: contracts.length,
    totalAnnualValue: 0,
    byStatus: { active: 0, expiring_soon: 0, expired: 0 },
    byCategory: {},
  };

  for (const contract of contracts) {
    summary.totalAnnualValue += contract.annualValue;

    if (summary.byStatus[contract.status] === undefined) {
      summary.byStatus[contract.status] = 0;
    }
    summary.byStatus[contract.status] += 1;

    if (!summary.byCategory[contract.category]) {
      summary.byCategory[contract.category] = { count: 0, totalValue: 0 };
    }
    summary.byCategory[contract.category].count += 1;
    summary.byCategory[contract.category].totalValue += contract.annualValue;
  }

  return summary;
}

module.exports = { computeSummary };
