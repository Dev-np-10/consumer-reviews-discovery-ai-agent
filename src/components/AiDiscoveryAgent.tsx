import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Loader2,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Filter,
  FileText,
  AlertCircle
} from 'lucide-react';
import { NavTab } from './TopBar';

interface AiDiscoveryAgentProps {
  selectedCategory: string;
  selectedCity: string;
  initialQuery?: string;
  onNavigateTab: (tab: NavTab) => void;
}

export const AiDiscoveryAgent: React.FC<AiDiscoveryAgentProps> = ({
  selectedCategory,
  selectedCity,
  initialQuery = '',
  onNavigateTab,
}) => {
  const [query, setQuery] = useState(initialQuery || '');
  const [focusArea, setFocusArea] = useState<string>('Retention & Churn Dynamics');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [responseMarkdown, setResponseMarkdown] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const predefinedPrompts = [
    {
      title: "Grooming vs Repair Segments",
      prompt: "Under strict quality controls, compare the 'Routine Grooming Loyalists' vs 'Seasonal Breakdown Distress' segments. Without assuming unstated demographics, what distinct retention mechanics does each segment require?",
      category: "All Categories",
      city: "All Metros",
      focus: "User Segmentation & Bias Controls"
    },
    {
      title: "Silent Churn Interview Guide",
      prompt: "Draft an empirical 1-on-1 interview guide for 'Silent Churners' (customers who rated 4-5 stars but haven't rebooked in 120 days). Include non-leading questions to uncover what substitute took over.",
      category: "All Categories",
      city: "All Metros",
      focus: "Methodological Controls & Interviews"
    },
    {
      title: "Conflicting Evidence: AC Repair",
      prompt: "Highlight the conflicting customer evidence in AC repair reviews between emergency speed praises vs capacity collapse complaints. How should product leadership resolve this tension?",
      category: "AC & Appliance Repair",
      city: "Delhi NCR",
      focus: "Methodological Controls & Interviews"
    },
    {
      title: "Plumbing Poaching Economics",
      prompt: "Analyze technician off-platform poaching across plumbing and electrician categories under strict non-inference rules. How can Urban Company align partner incentives to stop direct cash deals?",
      category: "Electrician & Plumber",
      city: "All Metros",
      focus: "Disintermediation & Alternatives"
    },
    {
      title: "UC Plus Multiplier & Household Hub",
      prompt: "Evaluate why UC Plus members show 58% 90-day repeat rates compared to 23% for non-members. What product levers could expand this to household family members without demographic guesswork?",
      category: "All Categories",
      city: "All Metros",
      focus: "Retention & Churn Dynamics"
    }
  ];

  const handleRunQuery = async (customPrompt?: string) => {
    const promptToRun = customPrompt || query;
    if (!promptToRun.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/gemini/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: promptToRun,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          city: selectedCity !== 'All' ? selectedCity : undefined,
          focusArea,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Server error while processing discovery query');
      }

      setResponseMarkdown(data.analysis);
    } catch (err: any) {
      console.error('AI Discovery Agent Error:', err);
      setError(
        err.message ||
          'Failed to communicate with AI Discovery Server. Please check your connection or API Key configuration.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!responseMarkdown) return;
    navigator.clipboard.writeText(responseMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Agent Banner */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Interactive Retention Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>Gemini GenAI Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Urban Company Consumer Reviews Discovery Agent</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl">
              Query the full public review corpus using a senior consumer researcher persona. Synthesize booking triggers, customer expectations, off-platform leakage vectors, and concrete customer-side product opportunities.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto text-xs font-mono text-neutral-500 bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-200">
            <span>Model: gemini-4-hydrogen</span>
          </div>
        </div>

        {/* Focus Dimension & Context Strip */}
        <div className="mt-5 pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-neutral-500 font-medium">Research Dimension:</span>
          {[
            'User Segmentation & Bias Controls',
            'Retention & Churn Dynamics',
            'Booking Triggers & Expectations',
            'Disintermediation & Alternatives',
            'Methodological Controls & Interviews',
            'Unmet Needs & Product Opportunities',
          ].map((dim) => (
            <button
              key={dim}
              onClick={() => setFocusArea(dim)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                focusArea === dim
                  ? 'bg-neutral-900 text-white font-medium'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {dim}
            </button>
          ))}
        </div>

        {/* Methodological Control Notice */}
        <div className="mt-3 py-1.5 px-3 bg-neutral-50 border border-neutral-200/80 rounded-md text-[11px] text-neutral-600 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
            <span><strong>Scientific Quality Protocol:</strong> Mitigates selection bias · Protects silent churners · Rejects demographic guessing · Surfaces conflicting evidence.</span>
          </div>
          <button
            onClick={() => onNavigateTab('user-segments')}
            className="text-neutral-900 font-semibold hover:underline"
          >
            View Bias Framework &rarr;
          </button>
        </div>

        {/* Prompt Input Form */}
        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <textarea
              rows={3}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask an analytical question (e.g. 'Synthesize customer dissatisfaction quotes regarding spare parts pricing in AC repair and recommend how a digital locker can solve it')..."
              className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-lg text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
            />
          </div>
          <button
            onClick={() => handleRunQuery()}
            disabled={loading || !query.trim()}
            className="px-5 py-3 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2 shrink-0 self-stretch sm:self-auto"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Synthesizing...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Run Discovery Query</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Query Starter Chips */}
        <div className="mt-4 pt-3 border-t border-neutral-100">
          <div className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider mb-2">
            Curated Research Queries
          </div>
          <div className="flex flex-wrap gap-2">
            {predefinedPrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(item.prompt);
                  setFocusArea(item.focus);
                  handleRunQuery(item.prompt);
                }}
                disabled={loading}
                className="text-left text-xs px-3 py-1.5 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-neutral-200/80 text-neutral-800 transition-colors flex items-center gap-1.5 disabled:opacity-50"
              >
                <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                <span className="font-medium">{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Error State */}
      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold">Analysis Generation Error</div>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Results / Analysis Display */}
      {responseMarkdown && (
        <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h3 className="text-sm font-bold text-neutral-900">
                Synthesized Product Research Briefing
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-neutral-700 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Analysis'}</span>
              </button>
              <button
                onClick={() => onNavigateTab('executive-report')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-neutral-900 hover:bg-neutral-800 rounded-md transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Full PDF Report</span>
              </button>
            </div>
          </div>

          {/* Formatted Markdown Output */}
          <div className="prose prose-sm max-w-none text-neutral-800 text-xs sm:text-sm leading-relaxed space-y-3 font-normal">
            {responseMarkdown.split('\n\n').map((paragraph, idx) => {
              // Section Header styling
              if (paragraph.startsWith('###')) {
                return (
                  <h4 key={idx} className="text-sm sm:text-base font-bold text-neutral-950 pt-3 pb-1 border-b border-neutral-100">
                    {paragraph.replace(/^###\s*/, '')}
                  </h4>
                );
              }
              if (paragraph.startsWith('##')) {
                return (
                  <h3 key={idx} className="text-base sm:text-lg font-bold text-neutral-950 pt-4 pb-1">
                    {paragraph.replace(/^##\s*/, '')}
                  </h3>
                );
              }
              // List styling
              if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                const items = paragraph.split('\n');
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1.5 my-2 text-neutral-700">
                    {items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        {item.replace(/^[-*]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-neutral-700 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </section>
      )}

      {/* Pre-Generated Research Archetypes (Always available for immediate reference) */}
      {!responseMarkdown && !loading && (
        <section className="bg-neutral-50 border border-neutral-200 rounded-xl p-6 text-xs text-neutral-600 space-y-4">
          <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm">
            <BookOpen className="w-4 h-4 text-neutral-700" />
            <span>How the AI Discovery Agent Analyzes Consumer Reviews</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-neutral-700">
            <div className="p-3.5 bg-white rounded-lg border border-neutral-200">
              <strong className="block text-neutral-900 mb-1">1. Isolates Core Triggers</strong>
              Categorizes whether customer intent was preventive routine, panic breakdown, festival surge, or rental relocation.
            </div>
            <div className="p-3.5 bg-white rounded-lg border border-neutral-200">
              <strong className="block text-neutral-900 mb-1">2. Maps Expectation Gaps</strong>
              Evaluates delta between pre-service expectations (cleanup, pricing honesty) and post-service doorstep realities.
            </div>
            <div className="p-3.5 bg-white rounded-lg border border-neutral-200">
              <strong className="block text-neutral-900 mb-1">3. Prescribes Product Levers</strong>
              Translates qualitative complaints into concrete customer-facing features that directly lift 90-day retention rates.
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
