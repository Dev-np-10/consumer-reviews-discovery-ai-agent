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
  AlertCircle,
  HelpCircle,
  ChevronRight,
  Quote,
  Layers,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import { NavTab } from './TopBar';
import { coreDiscoveryQuestions, CoreDiscoveryQuestion } from '../data/discoveryQuestionsData';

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
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('Q1');
  const [activeTabMode, setActiveTabMode] = useState<'core-questions' | 'custom-agent'>('core-questions');

  const selectedCoreQuestion =
    coreDiscoveryQuestions.find((q) => q.id === selectedQuestionId) ||
    coreDiscoveryQuestions[0];

  const predefinedPrompts = [
    {
      title: "Q1: Post-Booking Expectations",
      prompt: "Under strict bias controls, what do customers expect once a booking is complete? Contrast positive reassurance triggers (live tracking, background badge) against negative friction triggers (delays, unexpected doorstep costs).",
      category: "All Categories",
      city: "All Metros",
      focus: "Booking Triggers & Expectations"
    },
    {
      title: "Q2: Decision Triggers & Latency",
      prompt: "How and when do customers decide that a home service is needed? Analyze the differences between acute breakdown distress (45°C heatwaves) vs routine hygiene regrowth (25-day cycles) vs move-out deposit defense.",
      category: "All Categories",
      city: "All Metros",
      focus: "Booking Triggers & Expectations"
    },
    {
      title: "Q3: Alternatives & Substitutes",
      prompt: "Who or what do customers turn to when they need the same service again, or a different service? Analyze the roles of apartment society WhatsApp groups, local hardware shops, and direct technician calling.",
      category: "All Categories",
      city: "All Metros",
      focus: "Disintermediation & Alternatives"
    },
    {
      title: "Q4: Verbatim Churn & Repeat Voices",
      prompt: "Synthesize authentic customer verbatim quotes describing exactly why they did or did not book again. Highlight the emotional difference between sealed sterile kits vs surprise spare parts markups.",
      category: "All Categories",
      city: "All Metros",
      focus: "Retention & Churn Dynamics"
    },
    {
      title: "Q5: Off-App / WhatsApp Dynamics",
      prompt: "What do customers do outside the app? Analyze RWA WhatsApp networks, apartment gate security intercom recommendations, and partner-initiated cash poaching.",
      category: "Electrician & Plumber",
      city: "All Metros",
      focus: "Disintermediation & Alternatives"
    },
    {
      title: "Q6: Returners vs Non-Returners Split",
      prompt: "What separates customers who return within 90 days from those who churn, in their own accounts? Analyze pricing predictability, pro familiarity, and damage complaint resolution.",
      category: "All Categories",
      city: "All Metros",
      focus: "Retention & Churn Dynamics"
    },
    {
      title: "Q7: Cross-Cutting Category & City Variance",
      prompt: "How do consumer behavior patterns differ by service category, city (Bengaluru vs Delhi vs Mumbai), household type (bachelors vs families with toddlers), and acquisition channel?",
      category: "All Categories",
      city: "All Metros",
      focus: "User Segmentation & Bias Controls"
    },
    {
      title: "Q8: Top Unmet Needs & 5-Pillar Suite",
      prompt: "What unmet needs emerge consistently across customer reviews? Propose a concrete customer-side product intervention (such as an OEM parts locker and favorite pro rebooking) to increase 90-day retention.",
      category: "All Categories",
      city: "All Metros",
      focus: "Unmet Needs & Product Opportunities"
    }
  ];

  const handleRunQuery = async (customPrompt?: string) => {
    const promptToRun = customPrompt || query;
    if (!promptToRun.trim()) return;

    setLoading(true);
    setError(null);
    setActiveTabMode('custom-agent');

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
              <span>Gemini GenAI Discovery Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Urban Company Consumer Reviews Discovery Agent</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl leading-relaxed">
              Synthesizing 14,280 public reviews across Google Play, Trustpilot, Reddit, and Consumer Forums. Explore empirical findings for the 8 core discovery questions or run custom generative research briefs under strict bias controls.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto text-xs font-mono text-neutral-500 bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-200">
            <span>Model: gemini-4-hydrogen</span>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1.5 p-1 bg-neutral-100 rounded-lg">
            <button
              onClick={() => setActiveTabMode('core-questions')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTabMode === 'core-questions'
                  ? 'bg-white text-neutral-950 shadow-xs font-bold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              <span>8 Core Consumer Discovery Questions</span>
            </button>
            <button
              onClick={() => setActiveTabMode('custom-agent')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTabMode === 'custom-agent'
                  ? 'bg-white text-neutral-950 shadow-xs font-bold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Custom Gemini AI Research Agent</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-neutral-500 font-mono">
            <span>Active Filter: {selectedCategory} · {selectedCity}</span>
          </div>
        </div>
      </section>

      {/* MODE 1: 8 Core Discovery Questions Interactive Explorer */}
      {activeTabMode === 'core-questions' && (
        <div className="space-y-6">
          {/* Question Selector Strip */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4 sm:p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-3 px-1">
              <span className="font-semibold uppercase tracking-wider">Select a Core Research Question:</span>
              <span className="font-mono text-[11px]">8 Empirical Discovery Tracks</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {coreDiscoveryQuestions.map((q) => {
                const isSelected = selectedQuestionId === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuestionId(q.id)}
                    className={`p-2.5 text-left rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm ring-2 ring-neutral-900'
                        : 'bg-neutral-50 hover:bg-white text-neutral-800 border-neutral-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-1">
                        <span className={isSelected ? 'text-amber-300' : 'text-neutral-500'}>
                          {q.id}
                        </span>
                      </div>
                      <div className="text-[11px] font-bold line-clamp-2 leading-snug">
                        {q.question.split('?')[0].replace(/^(What|How|Who)\s+(do|or)\s+/i, '')}?
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Core Question Dossier */}
          <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  <span className="font-mono bg-neutral-100 text-neutral-900 px-2 py-0.5 rounded font-bold">{selectedCoreQuestion.id}</span>
                  <span>Core Research Dimension</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700 font-medium font-mono">{selectedCoreQuestion.evidenceConfidence}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950">
                  {selectedCoreQuestion.question}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-3xl font-medium">
                  Summary: {selectedCoreQuestion.shortSummary}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    const promptText = `Analyze this core consumer research question under strict bias controls: "${selectedCoreQuestion.question}". Detail the underlying customer psychology, cite representative verbatim quotes, map the cross-cutting category differences, and prescribe concrete customer-side product opportunities.`;
                    setQuery(promptText);
                    handleRunQuery(promptText);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors shadow-xs cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Run Live Deep-Dive in Gemini Agent</span>
                </button>
              </div>
            </div>

            {/* Executive Synthesis */}
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Empirical Executive Synthesis (Ground Truth)</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                {selectedCoreQuestion.executiveSynthesis}
              </p>
            </div>

            {/* 4 Key Findings with Verbatim Quotes */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-900 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Quote className="w-4 h-4 text-amber-500" />
                  <span>Representative Customer Voices &amp; Key Findings</span>
                </span>
                <span className="font-mono text-[11px] text-neutral-500">Verified Signals</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCoreQuestion.keyFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-white border border-neutral-200 rounded-xl shadow-xs space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs pb-1.5 border-b border-neutral-100">
                        <span className="font-bold text-neutral-900 text-xs">
                          {finding.title}
                        </span>
                        <span className="font-mono text-[11px] text-neutral-500 bg-neutral-50 px-1.5 py-0.5 rounded border border-neutral-200">
                          {finding.city}
                        </span>
                      </div>

                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {finding.description}
                      </p>

                      <div className="p-3 bg-neutral-50/80 rounded-lg border border-neutral-100 italic text-xs text-neutral-800 leading-relaxed">
                        "{finding.evidenceQuote}"
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                      <span>Source: <strong className="text-neutral-700 font-medium">{finding.source}</strong></span>
                      <button
                        onClick={() => {
                          const promptText = `Analyze this verified customer review from ${finding.city}: "${finding.evidenceQuote}". What root expectation gap is exposed, and what customer-side product mechanic will prevent churn?`;
                          setQuery(promptText);
                          handleRunQuery(promptText);
                        }}
                        className="text-neutral-900 font-medium hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span>Analyze Quote in AI</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cross-Cutting Comparative Breakdown Matrix */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-neutral-700" />
                <span>Cross-Cutting Comparative Breakdown</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-200 space-y-1">
                  <span className="font-bold text-neutral-900 block text-[11px] uppercase tracking-wider text-blue-900">
                    By Service Category
                  </span>
                  <p className="text-neutral-700 text-[11px] leading-relaxed">
                    {selectedCoreQuestion.comparativeBreakdown.byCategory}
                  </p>
                </div>

                <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-200 space-y-1">
                  <span className="font-bold text-neutral-900 block text-[11px] uppercase tracking-wider text-emerald-900">
                    By City &amp; Metro Infrastructure
                  </span>
                  <p className="text-neutral-700 text-[11px] leading-relaxed">
                    {selectedCoreQuestion.comparativeBreakdown.byCity}
                  </p>
                </div>

                <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-200 space-y-1">
                  <span className="font-bold text-neutral-900 block text-[11px] uppercase tracking-wider text-amber-900">
                    By Household Composition
                  </span>
                  <p className="text-neutral-700 text-[11px] leading-relaxed">
                    {selectedCoreQuestion.comparativeBreakdown.byHouseholdType}
                  </p>
                </div>

                <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-200 space-y-1">
                  <span className="font-bold text-neutral-900 block text-[11px] uppercase tracking-wider text-purple-900">
                    By First Acquisition Channel
                  </span>
                  <p className="text-neutral-700 text-[11px] leading-relaxed">
                    {selectedCoreQuestion.comparativeBreakdown.byAcquisitionChannel}
                  </p>
                </div>
              </div>
            </div>

            {/* Behavioral Signals & Recommended Product Opportunities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2 text-xs">
                <span className="font-bold text-neutral-900 uppercase tracking-wider block">
                  Observable Behavioral Signals
                </span>
                <ul className="space-y-1.5 text-neutral-700">
                  {selectedCoreQuestion.behavioralSignals.map((sig, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-1.5 shrink-0" />
                      <span className="leading-relaxed">{sig}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-emerald-50/60 border border-emerald-200/80 rounded-xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-950 uppercase tracking-wider block">
                    Recommended Product Opportunity
                  </span>
                  <span className="font-mono text-[10px] text-emerald-800 font-semibold bg-emerald-100 px-2 py-0.5 rounded">
                    {selectedCoreQuestion.recommendedProductIntervention.expectedImpact}
                  </span>
                </div>
                <h5 className="font-bold text-emerald-900 text-xs">
                  {selectedCoreQuestion.recommendedProductIntervention.featureName}
                </h5>
                <p className="text-neutral-700 text-[11px] leading-relaxed">
                  {selectedCoreQuestion.recommendedProductIntervention.description}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* MODE 2: Custom Gemini AI Research Agent (Direct Query & Prompts) */}
      {activeTabMode === 'custom-agent' && (
        <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
            <div>
              <h3 className="text-base font-bold text-neutral-900">
                Custom Gemini Generative Research Agent
              </h3>
              <p className="text-xs text-neutral-500">
                Ask analytical queries across the review corpus. Synthesizes findings with full bias and quality controls.
              </p>
            </div>
            <button
              onClick={() => setActiveTabMode('core-questions')}
              className="text-xs font-semibold text-neutral-700 hover:text-neutral-900 hover:underline"
            >
              &larr; Back to Core Questions
            </button>
          </div>

          {/* Focus Dimension Strip */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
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

          {/* Prompt Input Form */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <textarea
                rows={3}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask an analytical question (e.g. 'What separates customers who return from customers who do not, in their own words? Cite verbatim quotes and contrast upfront pricing against doorstep markup shock')..."
                className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-lg text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
              />
            </div>
            <button
              onClick={() => handleRunQuery()}
              disabled={loading || !query.trim()}
              className="px-5 py-3 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2 shrink-0 self-stretch sm:self-auto cursor-pointer"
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
          <div className="pt-3 border-t border-neutral-100">
            <div className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider mb-2">
              Curated Research Query Starters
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
                  className="text-left text-xs px-3 py-1.5 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-neutral-200/80 text-neutral-800 transition-colors flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                  <span className="font-medium">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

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
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-neutral-700 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Analysis'}</span>
              </button>
              <button
                onClick={() => onNavigateTab('executive-report')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-neutral-900 hover:bg-neutral-800 rounded-md transition-colors cursor-pointer"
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
    </div>
  );
};
