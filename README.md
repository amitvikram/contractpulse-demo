# ContractPulse

A small vendor contract management dashboard for an ops team: a list of vendor contracts
(software, facilities, insurance, logistics, etc.) with a summary view showing total value and
counts by status and category.

This repo exists to be **a demo client repo for FDE-Toolkit** — something realistic to connect,
spin up a sandbox against, and run the full ask → sandbox → client approval → PR → admin review
loop on.

## Run it

```bash
npm install
npm test     # Jest — unit tests on the summary logic + a couple of API integration tests
npm start    # http://localhost:5800
```

No build step — plain Express API + static HTML/CSS/vanilla JS.

## The gap this demo targets

The summary cards on the dashboard show total value and counts by status, but **nothing about
renewal dates** — even though every contract record has one (visible per-row in the table, just
not aggregated). That's deliberate: it's the same gap the FDE-Toolkit PRD uses as its own running
example —

> An FDE sits with a business user who says "can the summary include contract renewal dates?"

## Using this with FDE-Toolkit

1. Push this repo to GitHub (see below) and install the FDE-Toolkit GitHub App on it.
2. Create an engagement pointing at this repo, spin up a sandbox.
3. In the FDE workspace, type exactly the PRD's example ask:
   > Can the summary include contract renewal dates?
4. Generate the client approval link, open it, approve.
5. Watch a real PR land on GitHub with the enriched description (intent, plan, test result,
   approval record) — then review/merge it from the admin queue.

Note: the MVP's mock agent adapter records the request as a real, genuine diff (in
`FDE_CHANGES.md`) rather than actually writing the renewal-aggregation code — see the main
FDE-Toolkit README for what's real vs. mocked in that build. The value of this repo is being a
believable, real GitHub repo with real tests and a real running app to point the toolkit at.

## Pushing to GitHub

```bash
git remote add origin https://github.com/<your-username>/contractpulse-demo.git
git push -u origin main
```

(Create the empty repo on GitHub first — via the web UI, or `gh repo create contractpulse-demo
--private --source=. --remote=origin` if you have the GitHub CLI installed.)
