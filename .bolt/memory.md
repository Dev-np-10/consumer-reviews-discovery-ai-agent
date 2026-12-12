# Project memory

## Product intent & audience

- Vite + React dashboard for customer feedback/review analytics across ten sections: Overview, Categories, City Matrix, Retention & Churn, Segments & Bias, Reviews Explorer, AI Analyst, Product Roadmap, Executive Report, Scheduler.
- Users analyze reviews (ratings, sentiment, repeat behavior, benchmarks), export results as Excel/PDF, share/email reports, and automate recurring research runs; audience includes stakeholders who consume reports/exports/emails and operations users monitoring automated pipelines.

## Brand personality & voice

- Analytical, professional, methodology-transparent (README documents data sources and methodology).

## Visual design & UX direction

- Export/share buttons use hover descriptions to explain download contents; keep these in sync with export changes (no stale mentions of removed columns).
- Executive Report has an action row of blue-styled buttons (Excel, PDF, Email Report); email opens a dialog asking for a recipient address.
- Scheduler tab: four summary cards (daily schedule, last run, successful runs, total reviews discovered) above a full run log. Log entries show trigger type (scheduled/manual), status (Completed/Failed/Running), start time, duration, and volume figures (reviews processed, new reviews discovered, signals analyzed); failures show error details. Older entries load on demand via a "Show older runs" link. A "Run Research Now" button triggers manual runs with a "Running research…" pending state and clear error display.
- README uses text-based workflow diagrams as a substitute when real screenshots aren't available; convention is a `docs/screenshots/` folder with commented image placeholders ready to uncomment.

## Decisions, constraints & rationale

- Excel exports no longer include URL columns: review sheet dropped the URL column; sources tab dropped the source-links column. All other columns unchanged.
- Can't capture real screenshots in this environment (no browser access); README ships with flow diagrams + placeholder image references instead.
- Email report implemented via Supabase edge function using Resend; each send logged to a database table with recipient and delivery status. Delivery depends on a Resend account/key being configured; without it the UI shows a friendly "delivery not set up" message. No keys or credentials stored in code/memory.
- Scheduler: daily research run auto-triggers at 10:00 UTC via database-scheduled job; runs logged as scheduled or manual in a research-runs log table with status, timing, and volume metrics; Supabase browser client added to support the Scheduler tab.
- Current research run re-indexes the existing corpus and derives volumes from it (stable daily discovery delta) rather than crawling external platforms — logging/scheduling/trigger plumbing is real so a future crawler can write actual volumes into the same logs.

## Open questions & assumptions

- Should README screenshot placeholders be made more prominent/restructured? (Assistant offered; no user reply yet.)
- Resend integration untested end-to-end until an account/key is connected.
- Real crawler integration pending; until then, scheduled/manual run volumes are derived from the existing corpus rather than fresh external data.