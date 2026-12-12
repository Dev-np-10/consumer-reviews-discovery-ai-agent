import React, { useCallback, useEffect, useState } from 'react';
import {
  CalendarClock,
  RefreshCw,
  Play,
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  Zap,
  Database,
  AlertTriangle,
  History,
} from 'lucide-react';
import {
  fetchResearchRuns,
  triggerResearchRun,
  DAILY_SCHEDULE_TIME_UTC,
  type ResearchRun,
} from '../utils/researchRuns';

const RUNS_PAGE_SIZE = 20;

const formatDateTime = (iso: string | null) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatDuration = (run: ResearchRun) => {
  if (!run.finished_at) return '—';
  const seconds = Math.max(
    1,
    Math.round((new Date(run.finished_at).getTime() - new Date(run.started_at).getTime()) / 1000),
  );
  return seconds < 60 ? `${seconds}s` : `${Math.round(seconds / 60)}m`;
};

const formatNumber = (n: number | null) => (n === null ? '—' : n.toLocaleString());

const StatusPill: React.FC<{ status: ResearchRun['status'] }> = ({ status }) => {
  if (status === 'success') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
        <CheckCircle2 className="w-3 h-3" /> Completed
      </span>
    );
  }
  if (status === 'failed') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-800 border border-rose-200">
        <XCircle className="w-3 h-3" /> Failed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
      <Loader2 className="w-3 h-3 animate-spin" /> Running
    </span>
  );
};

export const ResearchScheduler: React.FC = () => {
  const [runs, setRuns] = useState<ResearchRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [triggering, setTriggering] = useState(false);
  const [triggerError, setTriggerError] = useState('');
  const [visibleCount, setVisibleCount] = useState(RUNS_PAGE_SIZE);

  const loadRuns = useCallback(async () => {
    try {
      setLoadError('');
      const data = await fetchResearchRuns();
      setRuns(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Could not load the research run log.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRuns();
  }, [loadRuns]);

  const handleTrigger = async () => {
    if (triggering) return;
    setTriggering(true);
    setTriggerError('');
    try {
      await triggerResearchRun();
      await loadRuns();
    } catch (err) {
      setTriggerError(err instanceof Error ? err.message : 'Something went wrong starting the run.');
      await loadRuns();
    } finally {
      setTriggering(false);
    }
  };

  const succeeded = runs.filter((r) => r.status === 'success');
  const totalDiscovered = succeeded.reduce((acc, r) => acc + (r.new_reviews_found ?? 0), 0);
  const lastRun = runs[0];
  const nextScheduledUtc = `${DAILY_SCHEDULE_TIME_UTC} UTC`;

  const renderSkeleton = () => (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-20 bg-neutral-100 animate-pulse rounded-lg" />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header + Schedule summary */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-neutral-900 text-white flex items-center justify-center shrink-0">
              <CalendarClock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-neutral-950">Research Scheduler</h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Automated daily discovery runs across the public review corpus, with full execution logs and
                processed volumes.
              </p>
            </div>
          </div>

          <button
            onClick={handleTrigger}
            disabled={triggering}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed rounded-lg transition-colors shadow-xs cursor-pointer whitespace-nowrap self-start sm:self-auto"
            title="Start a new research run immediately — results are logged below when it finishes"
          >
            {triggering ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Running research…</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Run Research Now</span>
              </>
            )}
          </button>
        </div>

        {triggerError && (
          <div className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-900">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
            <span>{triggerError}</span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg">
            <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
              <Clock className="w-3 h-3" /> Daily Schedule
            </div>
            <span className="text-lg font-bold font-mono text-neutral-950 mt-1 block">{nextScheduledUtc}</span>
            <span className="text-[10px] text-neutral-500">Automatic trigger, every day</span>
          </div>
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg">
            <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
              <History className="w-3 h-3" /> Last Run
            </div>
            <span className="text-lg font-bold font-mono text-neutral-950 mt-1 block">
              {lastRun ? formatDateTime(lastRun.started_at) : 'Not yet run'}
            </span>
            <span className="text-[10px] text-neutral-500">
              {lastRun ? (lastRun.trigger_type === 'scheduled' ? 'Scheduled trigger' : 'Manual trigger') : 'Trigger a run to populate the log'}
            </span>
          </div>
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg">
            <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
              <CheckCircle2 className="w-3 h-3" /> Successful Runs
            </div>
            <span className="text-lg font-bold font-mono text-neutral-950 mt-1 block">{succeeded.length}</span>
            <span className="text-[10px] text-neutral-500">Of {runs.length} logged</span>
          </div>
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg">
            <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
              <Zap className="w-3 h-3" /> Reviews Discovered
            </div>
            <span className="text-lg font-bold font-mono text-neutral-950 mt-1 block">
              {formatNumber(totalDiscovered)}
            </span>
            <span className="text-[10px] text-neutral-500">Across all completed runs</span>
          </div>
        </div>
      </div>

      {/* Run log */}
      <div className="bg-white border border-neutral-200 rounded-xl shadow-xs overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-neutral-500" />
            <h3 className="text-sm font-bold text-neutral-950">Run Log</h3>
            <span className="text-[11px] font-mono text-neutral-500">
              {runs.length > 0 ? `(${runs.length} run${runs.length === 1 ? '' : 's'})` : ''}
            </span>
          </div>
          <button
            onClick={() => loadRuns()}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh the run log"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {loading ? (
          <div className="p-5">{renderSkeleton()}</div>
        ) : loadError ? (
          <div className="p-8 text-center space-y-2">
            <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
            <p className="text-sm text-neutral-700">{loadError}</p>
            <button
              onClick={loadRuns}
              className="text-xs font-semibold text-neutral-900 underline underline-offset-2 cursor-pointer"
            >
              Try again
            </button>
          </div>
        ) : runs.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <CalendarClock className="w-10 h-10 text-neutral-300 mx-auto" />
            <div>
              <p className="text-sm font-semibold text-neutral-900">No research runs yet</p>
              <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto leading-relaxed">
                Research runs automatically every day at {nextScheduledUtc}. You can also start one immediately
                with the "Run Research Now" button — each run's status, volumes, and timing will be logged here.
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-neutral-200">
            {runs.slice(0, visibleCount).map((run) => (
              <div key={run.id} className="px-5 py-4 hover:bg-neutral-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <StatusPill status={run.status} />
                    <span
                      className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                        run.trigger_type === 'scheduled'
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : 'bg-violet-50 text-violet-800 border border-violet-200'
                      }`}
                    >
                      {run.trigger_type === 'scheduled' ? 'SCHEDULED' : 'MANUAL'}
                    </span>
                    <span className="text-xs text-neutral-500 font-mono">
                      {formatDateTime(run.started_at)} UTC · {formatDuration(run)}
                    </span>
                  </div>

                  <div className="flex items-center gap-5 text-xs font-mono text-neutral-700">
                    <span title="Total review volume processed">
                      <span className="text-neutral-400 text-[10px] uppercase tracking-wide mr-1">Processed</span>
                      <strong>{formatNumber(run.reviews_processed)}</strong>
                    </span>
                    <span title="New reviews discovered on this run">
                      <span className="text-neutral-400 text-[10px] uppercase tracking-wide mr-1">New</span>
                      <strong className="text-emerald-700">+{formatNumber(run.new_reviews_found)}</strong>
                    </span>
                    <span title="Total indexed signals analyzed">
                      <span className="text-neutral-400 text-[10px] uppercase tracking-wide mr-1">Signals</span>
                      <strong>{formatNumber(run.signals_analyzed)}</strong>
                    </span>
                  </div>
                </div>

                {run.status === 'failed' && run.error_message && (
                  <div className="mt-2.5 flex items-start gap-2 text-[11px] text-rose-900 bg-rose-50 border border-rose-200 rounded-md px-3 py-2">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-600 mt-0.5" />
                    <span>{run.error_message}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && !loadError && runs.length > visibleCount && (
          <div className="px-5 py-3 border-t border-neutral-200 text-center">
            <button
              onClick={() => setVisibleCount((c) => c + RUNS_PAGE_SIZE)}
              className="text-xs font-semibold text-neutral-700 hover:text-neutral-950 underline underline-offset-2 cursor-pointer"
            >
              Show older runs ({runs.length - visibleCount} more)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
