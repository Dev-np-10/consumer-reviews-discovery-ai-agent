import { categoryMetrics, cityMetrics } from '../data/reviewsData';
import { productOpportunities } from '../data/productOpportunities';

export const REPORT_ID = 'UC-RET-2025-V4';

export interface EmailSendState {
  status: 'idle' | 'sending' | 'success' | 'error';
  errorMessage?: string;
}

export function buildReportContext(): Record<string, unknown> {
  return {
    headline: {
      totalCorpus: '14,280',
      repeatRate: '38.4',
      disintermediationRisk: '34.8',
      partsShock: '22.4',
    },
    categories: categoryMetrics.map((c) => ({
      category: c.category,
      repeat90DayRate: c.repeat90DayRate,
      averageRating: c.averageRating,
      disintermediationRisk: c.disintermediationRisk,
      primaryChurnDriver: c.primaryChurnDriver,
    })),
    cities: cityMetrics.map((c) => ({
      city: c.city,
      repeat90DayRate: c.repeat90DayRate,
      dominantPainPoint: c.dominantPainPoint,
    })),
    opportunities: productOpportunities.map((o) => ({
      id: o.id,
      title: o.title,
      tagline: o.tagline,
      expectedRepeatUplift: o.expectedRepeatUplift,
    })),
  };
}

export async function sendReportEmail(recipientEmail: string): Promise<void> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('The report delivery service is not connected. Please try again later.');
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/send-report-email`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      recipientEmail,
      reportId: REPORT_ID,
      reportContext: buildReportContext(),
    }),
  });

  let payload: { error?: string } = {};
  try {
    payload = await response.json();
  } catch {
    // Non-JSON response body — fall through to status-based error.
  }

  if (!response.ok) {
    throw new Error(payload.error || `The report could not be sent (error ${response.status}).`);
  }
}
