/*
# Email report delivery log

1. Purpose
- Tracks every "Send email report" submission from the Executive Report view:
  recipient address, the filters/report context the user asked to share, and
  delivery status returned by the email provider.

2. New Tables
- `email_reports`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `recipient_email` (text, not null — validated as an email address by a CHECK constraint)
  - `report_id` (text, not null — the dossier identifier, e.g. "UC-RET-2025-V4")
  - `report_context` (jsonb, not null — small summary payload: headline metrics, category/city scope)
  - `status` (text, not null, default 'queued' — queued | sent | failed)
  - `error_message` (text, nullable — provider error details when status is 'failed')
  - `created_at` (timestamptz, default now())

3. Security
- RLS enabled on `email_reports`.
- No SELECT policy: rows can only be inserted, never read back through the anon key
  (prevents using the table to enumerate other recipients' report sends).
- INSERT allowed for anon + authenticated (this app has no sign-in).
- Grants: INSERT + SELECT only on the insert-visible columns, for anon and authenticated;
  service_role granted full access for the edge function that writes delivery status.
- A sequence grant is not needed (the id is a uuid default).

4. Important Notes
- No user_id / auth.uid(): single-tenant app with no sign-in, per project conventions.
- The edge function updates `status` using the service role key, which bypasses RLS
  but still needs explicit column grants.
*/

CREATE TABLE IF NOT EXISTS email_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_email text NOT NULL CHECK (recipient_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  report_id text NOT NULL,
  report_context jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'sent', 'failed')),
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE email_reports ENABLE ROW LEVEL SECURITY;

GRANT INSERT (recipient_email, report_id, report_context) ON email_reports TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_email_reports" ON email_reports;
CREATE POLICY "anon_insert_email_reports"
ON email_reports FOR INSERT
TO anon, authenticated
WITH CHECK (true);

GRANT SELECT (id, recipient_email, report_id, status, error_message, created_at) ON email_reports TO service_role;
GRANT UPDATE (status, error_message) ON email_reports TO service_role;