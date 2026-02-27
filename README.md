# Datadog TAM Observability Adoption POC

Role-aligned POC for **Datadog Technical Account Manager 2 (Dublin/London)**.

## What this demonstrates
- TAM-style customer adoption assessment across cloud, observability, and operational maturity.
- Recommendation engine that maps technical gaps to prioritized next actions.
- QBR-oriented summary output for stakeholder conversations.

## Structure
- `backend/`: Express API for adoption scoring and recommendations.
- `data/`: Sample customer operational profiles.
- `scripts/`: Summary generator for customer-by-customer QBR notes.
- `docs/architecture.md`: Design notes and extension path.

## Run
1. `cd backend`
2. `npm install`
3. `npm run dev`

API endpoints:
- `GET /health`
- `GET /customers`
- `GET /assessment/:id`

QBR summary script:
1. From project root: `node scripts/generate-qbr-summary.js`

## Role-fit highlights
- Mirrors TAM workflows: baseline, advisory, adoption plan, and executive summary.
- Uses practical technical dimensions from Datadog TAM expectations: cloud integration, telemetry quality, alert hygiene, CI/CD coverage.
- Supports monthly/quarterly review prep with concise action-oriented recommendations.