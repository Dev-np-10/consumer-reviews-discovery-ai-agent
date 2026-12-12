# Urban Company Discovery Agent

An AI-powered consumer research and retention analytics dashboard that analyzes 320+ verified public consumer reviews of Urban Company across service categories and cities, surfacing booking triggers, churn drivers, 90-day repeat behavior, and product opportunities.

## Key Features

### 1. Overview & Trends
A headline dashboard summarizing the entire research corpus: indexed signal volume, average rating, 90-day repeat rate, and disintermediation (off-platform poaching) risk. Includes trend visualizations and quick-jump links into every other section.

### 2. Category Comparison
Side-by-side benchmarking of eight service categories (Salon for Women, Men's Grooming, AC & Appliance Repair, Deep Home Cleaning, Electrician & Plumber, Water Purifier, Painting & Waterproofing). Each category shows sample size, average rating, repeat rate, churn driver, average ticket size, and a confidence score with margin of error.

### 3. City Matrix
Metro-level benchmarks (Bengaluru, Delhi NCR, Mumbai, Hyderabad, Pune, Chennai) covering response times, dominant local pain points, and city-specific infrastructure nuances that affect service delivery.

### 4. Retention & Churn Analysis
Deep-dive into 90-day repeat behavior: vocal attrition vs. silent (dark) churn, disintermediation attempts where customers take professionals off-platform, and the churn drivers mapped to each service category.

### 5. User Segments & Bias
Behavioral customer segments built strictly from observable actions (not inferred demographics), plus a research-quality panel documenting the bias controls applied to the analysis: selection bias disclosure, dark-churn boundaries, absence-of-evidence rules, and a zero-fabrication standard.

### 6. Reviews Explorer
Searchable, filterable explorer for the full 320-review corpus. Filter by category, city, platform, sentiment, and rating; read verbatim customer review text with unmet needs extracted; and send any individual quote straight to the AI Analyst for root-cause analysis.

### 7. AI Analyst (AI Discovery Agent)
A conversational discovery agent that answers research questions about the corpus. It can be driven manually or seeded with context — clicking "Ask AI" on a review quote, segment, or insight jumps here with a pre-filled, targeted analysis prompt.

### 8. Product Roadmap
Ranked product opportunities derived from the review evidence, each tied to the churn driver it addresses.

### 9. Executive Report
A print-ready executive summary view with three ways to share it: print/PDF via the browser's print dialog, the multi-tab Excel download, and **Email Report** — enter a recipient's address and the dossier summary (headline benchmarks, category scorecard, metro friction highlights, and product opportunities) is delivered as a formatted email.

### 10. Research Scheduler
Automated daily research runs with a full execution log:

- **Daily schedule** — research runs automatically every day at 10:00 UTC.
- **Manual trigger** — the "Run Research Now" button starts a run immediately.
- **Run log** — every run (scheduled or manual) is logged with its trigger type, status (completed / failed / running), start time, duration, review volume processed, new reviews discovered, and total signals analyzed.

### 11. Excel Export
One-click download of the full verified review corpus as a multi-tab Excel workbook (.xlsx) containing:

- **Verified Reviews** — every review with ID, date, city, category, rating, sentiment, cohort, booking trigger, expectations vs. reality, repeat behavior, unmet needs, and source platform
- **Sources & Review Volume** — per-platform volumes, corpus share, ratings, and disintermediation rates with a totals row
- **Category Benchmarks** — per-category statistical benchmarks and retention levers
- **City Benchmarks** — per-city metrics and local nuances
- **Methodology & Bias Controls** — the five research quality principles applied

## Typical Workflows

### Workflow 1: Investigate a churn problem

```
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│  Overview &      │    │  Categories /    │    │  Reviews         │
│  Trends          │───▶│  City Matrix     │───▶│  Explorer        │
│  Spot weak spot  │    │  Confirm gap &   │    │  Read verbatim   │
│                  │    │  churn driver    │    │  complaints      │
└──────────────────┘    └──────────────────┘    └────────┬─────────┘
                                                         │ Ask AI on a quote
┌──────────────────┐    ┌──────────────────┐             ▼
│  Product         │◀───│  AI Analyst      │◀────────────────────┐
│  Roadmap         │    │  Root-cause      │   pre-loaded prompt │
│  Feature fix     │    │  analysis        │                     │
└──────────────────┘    └──────────────────┘                     │
```

1. Start on **Overview & Trends** to spot the weakest repeat-rate category or city.
2. Jump into **Categories** or **City Matrix** to confirm the gap and read its churn driver.
3. Open **Reviews Explorer** filtered to that category/city and read verbatim complaints.
4. Click **Ask AI** on a telling quote — the AI Analyst opens with a pre-loaded root-cause prompt.
5. Check **Product Roadmap** for the feature opportunity that addresses the driver.

### Workflow 2: Share findings with stakeholders

```
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│  Top bar filters │    │  Download Excel  │    │  Email Report /  │
│  Scope city +    │───▶│  Multi-tab .xlsx │───▶│  Print to PDF    │
│  category        │    │  corpus export   │    │  executive deck  │
└──────────────────┘    └──────────────────┘    └──────────────────┘
```

1. Apply global **city and category filters** in the top bar to scope the analysis.
2. Click **Download Excel** to export the full corpus workbook.
3. Share it either way: click **Email Report** to send a summary dossier to a recipient's inbox, or open **Full Report** and use the browser's print-to-PDF to produce the executive deck.

### Workflow 3: Validate a hypothesis with the AI analyst

```
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│  User Segments   │    │  AI Analyst      │    │  Reviews         │
│  & Bias          │───▶│  Stress-test     │───▶│  Explorer        │
│  Pick segment    │    │  hypothesis      │    │  Cross-check     │
└──────────────────┘    └──────────────────┘    └──────────────────┘
```

1. Go to **User Segments & Bias** and pick a behavioral segment.
2. Use **Ask AI with prompt** to have the analyst stress-test the segment's churn hypothesis.
3. Cross-check cited evidence back in **Reviews Explorer**.

> **Screenshots:** the flow diagrams above map each workflow's screens in order. To attach real captures, take screenshots of the Overview, Category Comparison, Reviews Explorer, and AI Analyst views and add them to a `docs/screenshots/` folder, then reference them with `![Overview](docs/screenshots/overview.png)` at each step.

## Data & Methodology

The corpus is compiled from public review platforms (Google Play, Trustpilot, Reddit, MouthShut, Consumer Complaints) totaling ~14,280 indexed signals, with a de-duplicated 320-review master sample. All metrics are labeled as observed public signals rather than population censuses, and the analysis applies explicit bias controls documented in-app and in the Excel methodology tab.

## Tech Stack

- **React + TypeScript** (Vite)
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **SheetJS (xlsx)** for Excel export
- **Google Gemini API** (server-side) powering the AI Analyst
- **Supabase** (Postgres + Edge Functions) with **Resend** for email report delivery
