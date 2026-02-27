# Architecture Notes

## Objective
Provide a lightweight Technical Account Manager workflow demo that evaluates customer observability adoption and produces action plans for monthly and quarterly reviews.

## Components
- Data input: static customer operational profiles (`data/sample-customers.json`).
- Assessment engine: weighted scoring model (`backend/src/scoring.js`).
- API surface: endpoints for listing customers and retrieving assessments (`backend/server.js`).
- QBR output: command-line summary generator (`scripts/generate-qbr-summary.js`).

## TAM Mapping
- Coverage and signal quality align to monitoring adoption and operational stability.
- Cloud integration and CI/CD monitoring map to platform maturity and release safety.
- QBR readiness dimension supports executive communication and renewal alignment.

## Extension Path
- Replace static JSON with data from real telemetry APIs.
- Add account-specific adoption goals and trend comparisons.
- Integrate dashboard links and ownership metadata for account planning.