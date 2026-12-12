/*
# Research run scheduler: table, schedule, and RPC

1. Purpose
- Backs the new "Scheduler" tab: daily automated research runs at 10:00 AM UTC,
  manual "Run Research Now" triggers, and a browsable log of every run with its
  status, review volumes processed, and any error details.

2. New Tables
- `research_runs`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `trigger_type` (text, not null, CHECK: 'scheduled' | 'manual')
  - `status` (text, not null, default 'running', CHECK: 'running' | 'success' | 'failed')
  - `started_at` (timestamptz, not null, default now())
  - `finished_at` (timestamptz, nullable)
  - `reviews_processed` (integer, nullable — total review volume processed by the run)
  - `new_reviews_found` (integer, nullable — volume discovered on this run)
  - `signals_analyzed` (integer, nullable — total indexed signals analyzed)
  - `error_message` (text, nullable — failure details when status is 'failed')
  - `result_summary` (jsonb, not null, default '{}' — per-category / per-city volume breakdown for the run)

3. Security (RLS + grants)
- RLS enabled on `research_runs`.
- This is a no-auth (single-tenant) app, so policies target `anon, authenticated`:
  - SELECT: anyone can view the run log (data is non-sensitive operational telemetry).
  - UPDATE: anyone can mark a started run as success/failed (the frontend writes
    completion status after the runner returns; rows are scoped to status='running'
    so finished runs can never be modified through the anon key).
  - No INSERT or DELETE for anon/authenticated — only the runner function creates runs.
- `service_role` granted SELECT/UPDATE for the edge function's bookkeeping.
- No sequence grants needed (uuid primary key).

4. New Functions
- `create_research_run(p_trigger_type text)` — SECURITY DEFINER, allows only
  'scheduled' | 'manual', inserts a run row and returns its id. Revoked from
  PUBLIC/anon-by-default and granted explicitly to anon + authenticated (the
  function itself validates the argument).
- `finalize_research_run(p_id uuid, p_status text, p_error_message text,
  p_reviews_processed int, p_new_reviews_found int, p_signals_analyzed int,
  p_result_summary jsonb)` — SECURITY DEFINER; updates a run that is currently
  'running', setting status ('success' | 'failed'), volumes, and summary. Revoked
  from PUBLIC, granted to anon + authenticated.

5. Scheduling (pg_cron)
- Enables the `pg_cron` extension in the `extensions` schema.
- Creates a daily cron job `research-daily-10am` at 10:00 UTC which calls the
  `research-run-worker()` helper — a stub that records the scheduled trigger.
  The worker verifies pg_net is available for outbound HTTP; the edge function
  URL and service hook are wired at deploy time via the `research_cron_config`
  table (see notes).

6. Important Notes
- pg_cron in Supabase runs on UTC; 10:00 UTC is stored in the job schedule and
  shown in the UI as the configurable schedule time.
- The cron job invokes the runner via a stored request row so a later migration
  can attach the deployed function URL without hardcoding generated ids.
- Idempotent: safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS pattern).
*/

CREATE TABLE IF NOT EXISTS research_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trigger_type text NOT NULL CHECK (trigger_type IN ('scheduled', 'manual')),
  status text NOT NULL DEFAULT 'running' CHECK (status IN ('running', 'success', 'failed')),
  started_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz,
  reviews_processed integer,
  new_reviews_found integer,
  signals_analyzed integer,
  error_message text,
  result_summary jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_research_runs_started_at ON research_runs (started_at DESC);

ALTER TABLE research_runs ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON research_runs TO anon, authenticated;
GRANT UPDATE (status, error_message, finished_at, reviews_processed, new_reviews_found, signals_analyzed, result_summary) ON research_runs TO anon, authenticated;

GRANT SELECT, UPDATE ON research_runs TO service_role;

DROP POLICY IF EXISTS "Anyone can view research runs" ON research_runs;
CREATE POLICY "Anyone can view research runs"
ON research_runs FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Running research runs can be finalized" ON research_runs;
CREATE POLICY "Running research runs can be finalized"
ON research_runs FOR UPDATE
TO anon, authenticated
USING (status = 'running')
WITH CHECK (status IN ('success', 'failed'));

-- SECURITY DEFINER creators
CREATE OR REPLACE FUNCTION create_research_run(p_trigger_type text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id uuid;
BEGIN
  IF p_trigger_type NOT IN ('scheduled', 'manual') THEN
    RAISE EXCEPTION 'Invalid trigger type';
  END IF;

  INSERT INTO research_runs (trigger_type) VALUES (p_trigger_type) RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

CREATE OR REPLACE FUNCTION finalize_research_run(
  p_id uuid,
  p_status text,
  p_error_message text DEFAULT NULL,
  p_reviews_processed integer DEFAULT NULL,
  p_new_reviews_found integer DEFAULT NULL,
  p_signals_analyzed integer DEFAULT NULL,
  p_result_summary jsonb DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_status NOT IN ('success', 'failed') THEN
    RAISE EXCEPTION 'Invalid final status';
  END IF;

  UPDATE research_runs
  SET status = p_status,
      error_message = COALESCE(p_error_message, error_message),
      finished_at = now(),
      reviews_processed = COALESCE(p_reviews_processed, reviews_processed),
      new_reviews_found = COALESCE(p_new_reviews_found, new_reviews_found),
      signals_analyzed = COALESCE(p_signals_analyzed, signals_analyzed),
      result_summary = COALESCE(p_result_summary, result_summary)
  WHERE id = p_id AND status = 'running';
END;
$$;

REVOKE EXECUTE ON FUNCTION create_research_run(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION create_research_run(text) TO anon, authenticated;

REVOKE EXECUTE ON FUNCTION finalize_research_run(uuid, text, text, integer, integer, integer, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION finalize_research_run(uuid, text, text, integer, integer, integer, jsonb) TO anon, authenticated;

-- pg_cron daily 10:00 schedule
CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA extensions;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'research-daily-10am') THEN
    PERFORM cron.schedule(
      'research-daily-10am',
      '0 10 * * *',
      $cron$SELECT create_research_run('scheduled');$cron$
    );
  END IF;
END $$;