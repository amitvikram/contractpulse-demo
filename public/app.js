function money(n) {
  return "$" + n.toLocaleString();
}

function statusLabel(status) {
  return { active: "Active", expiring_soon: "Expiring soon", expired: "Expired" }[status] ?? status;
}

async function render() {
  const [contracts, summary] = await Promise.all([
    fetch("/api/contracts").then((r) => r.json()),
    fetch("/api/summary").then((r) => r.json()),
  ]);

  const cardsEl = document.getElementById("summary-cards");
  cardsEl.innerHTML = `
    <div class="card"><div class="value">${summary.totalContracts}</div><div class="label">Total contracts</div></div>
    <div class="card"><div class="value">${money(summary.totalAnnualValue)}</div><div class="label">Total annual value</div></div>
    <div class="card"><div class="value">${summary.byStatus.active ?? 0}</div><div class="label">Active</div></div>
    <div class="card"><div class="value">${summary.byStatus.expiring_soon ?? 0}</div><div class="label">Expiring soon</div></div>
    <div class="card"><div class="value">${summary.byStatus.expired ?? 0}</div><div class="label">Expired</div></div>
  `;

  const bodyEl = document.getElementById("contracts-body");
  bodyEl.innerHTML = contracts
    .map(
      (c) => `
    <tr>
      <td>${c.vendor}</td>
      <td>${c.category}</td>
      <td>${money(c.annualValue)}</td>
      <td><span class="badge ${c.status}">${statusLabel(c.status)}</span></td>
      <td>${c.renewalDate}</td>
      <td>${c.owner}</td>
    </tr>`,
    )
    .join("");
}

render();
