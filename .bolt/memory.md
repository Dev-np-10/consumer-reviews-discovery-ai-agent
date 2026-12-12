# Project memory

## Product intent & audience

- Vite + React dashboard for customer feedback/review analytics across nine sections: Overview, Categories, City Matrix, Retention & Churn, Segments & Bias, Reviews Explorer, AI Analyst, Product Roadmap, Executive Report.
- Users analyze reviews (ratings, sentiment, repeat behavior, benchmarks) and export results as Excel; audience includes stakeholders who consume reports/exports.

## Brand personality & voice

- Analytical, professional, methodology-transparent (README documents data sources and methodology).

## Visual design & UX direction

- Export buttons use hover descriptions to explain download contents; these must stay in sync with export changes (e.g., no stale mention of removed columns).
- README uses text-based workflow diagrams as a substitute when real screenshots aren't available; convention is a `docs/screenshots/` folder with commented image placeholders ready to uncomment.

## Decisions, constraints & rationale

- Excel exports no longer include URL columns: review sheet dropped the URL column; sources tab dropped the source-links column. All other columns (ratings, sentiment, repeat behavior, benchmarks, methodology) unchanged.
- Can't capture real screenshots in this environment (no browser access); README ships with flow diagrams + placeholder image references instead.

## Open questions & assumptions

- Should README screenshot placeholders be made more prominent/restructured? (Assistant offered; no user reply yet.)