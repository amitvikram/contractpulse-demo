const express = require("express");
const path = require("path");
const { contracts } = require("./src/data");
const { computeSummary } = require("./src/summary");

function createApp() {
  const app = express();

  app.use(express.static(path.join(__dirname, "public")));

  app.get("/api/contracts", (req, res) => {
    res.json(contracts);
  });

  app.get("/api/summary", (req, res) => {
    res.json(computeSummary(contracts));
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 5800;
  createApp().listen(port, () => {
    console.log(`ContractPulse listening on http://localhost:${port}`);
  });
}

module.exports = { createApp };
