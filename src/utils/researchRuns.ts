import { supabase } from './supabaseClient';

export type ResearchRunStatus = 'running' | 'success' | 'failed';
export type ResearchRunTrigger = 'scheduled' | 'manual';

export interface ResearchRun {
  id: string;
  trigger_type: ResearchRunTrigger;
  status: ResearchRunStatus;
  started_at: string;
  finished_at: string | null;
  reviews_processed: number | null;
  new_reviews_found: number | null;
  signals_analyzed: number | null;
  error_message: string | null;
}

export const DAILY_SCHEDULE_TIME_UTC = '10:00';

export async function fetchResearchRuns(limit = 60): Promise<ResearchRun[]> {
  const { data, error } = await supabase
    .from('research_runs')
    .select('*')
    .order('started_at', { ascending: false })
    .limit(limit);

  if (error) throw new Error('Could not load the research run log.');
  return (data ?? []) as ResearchRun[];
}

export async function triggerResearchRun(): Promise<{ runId: string; newReviewsFound: number | null }> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('The research runner is not connected. Please try again later.');
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/run-research`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ triggerType: 'manual' }),
  });

  let payload: { error?: string; runId?: string; newReviewsFound?: number | null } = {};
  try {
    payload = await response.json();
  } catch {
    // Non-JSON error body — fall through to status-based error.
  }

  if (!response.ok) {
    throw new Error(payload.error || `The research run failed (error ${response.status}).`);
  }

  if (!payload.runId) {
    throw new Error('The research runner returned an unexpected response.');
  }

  return { runId: payload.runId, newReviewsFound: payload.newReviewsFound ?? null };
}
