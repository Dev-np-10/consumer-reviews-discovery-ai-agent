# Project memory

## Product intent & audience

- Vite + React dashboard for customer feedback/review analytics across nine sections: Overview, Categories, City Matrix, Retention & Churn, Segments & Bias, Reviews Explorer, AI Analyst, Product Roadmap, Executive Report.
- Users analyze reviews (ratings, sentiment, repeat behavior, benchmarks), export results as Excel/PDF, and share reports; audience includes stakeholders who consume reports/exports/emails.

## Brand personality & voice

- Analytical, professional, methodology-transparent (README documents data sources and methodology).

## Visual design & UX direction

- Export/share buttons use hover descriptions to explain download contents; these must stay in sync with export changes (e.g., no stale mention of removed columns).
- Executive Report has an action row of blue-styled buttons (Excel, PDF, Email Report); email opens a dialog asking for a recipient address.
- README uses text-based workflow diagrams as a substitute when real screenshots aren't available; convention is a `docs/screenshots/` folder with commented image placeholders ready to uncomment.

## Decisions, constraints & rationale

- Excel exports no longer include URL columns: review sheet dropped the URL column; sources tab dropped the source-links column. All other columns unchanged.
- Can't capture real screenshots in this environment (no browser access); README ships with flow diagrams + placeholder image references instead.
- Email report feature: "Email Report" button on Executive Report opens a dialog to send a formatted dossier summary (headline benchmarks, category scorecard, metro friction, product opportunities) to a recipient. Implemented via Supabase edge function using Resend; each send is logged to a database table with recipient and delivery status.
- Delivery depends on a Resend account/key being configured; without it, the UI shows a friendly "delivery not set up" message instead of failing silently. No keys or credentials are stored in code/memory.

## Open questions & assumptions

- Should README screenshot placeholders be made more prominent/restructured? (Assistant offered; no user reply yet.)
- Resend integration is untested end-to-end until an account/key is connected.