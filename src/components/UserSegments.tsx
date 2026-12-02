import React, { useState, useRef } from 'react';
import {
  observableUserSegments,
  biasAndQualityFramework,
  conflictingEvidenceRegistry,
  primaryInterviewAgendas,
  UserSegment,
  SegmentEvidenceQuote
} from '../data/segmentsData';
import {
  Users,
  ShieldAlert,
  AlertTriangle,
  Scale,
  Sparkles,
  Quote,
  CheckCircle2,
  ChevronRight,
  Star,
  ExternalLink,
  ArrowDown,
  Layers,
  FileSearch,
  Check,
  Search
} from 'lucide-react';
import { NavTab } from './TopBar';

interface UserSegmentsProps {
  onNavigateTab: (tab: NavTab) => void;
  onAskAiWithPrompt: (prompt: string) => void;
  onInspectReviewsInExplorer?: (category: string) => void;
}

export const UserSegments: React.FC<UserSegmentsProps> = ({
  onNavigateTab,
  onAskAiWithPrompt,
  onInspectReviewsInExplorer,
}) => {
  const [selectedSegmentId, setSelectedSegmentId] = useState<string>('SEG-01');
  const [activeSubTab, setActiveSubTab] = useState<'segments' | 'conflicts' | 'interviews'>('segments');
  const [segmentDossierTab, setSegmentDossierTab] = useState<'evidence' | 'behaviors' | 'retention' | 'limitations'>('evidence');

  const evidenceVaultRef = useRef<HTMLDivElement>(null);

  const selectedSegment =
    observableUserSegments.find((s) => s.id === selectedSegmentId) ||
    observableUserSegments[0];

  const handleSelectSegment = (segId: string) => {
    setSelectedSegmentId(segId);
    setSegmentDossierTab('evidence'); // Make sure evidence is immediately displayed
    setTimeout(() => {
      evidenceVaultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <div className="space-y-8">
      {/* Bias and Quality Controls Disclosure Banner */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Methodological Rigor</span>
              <span aria-hidden="true">·</span>
              <span>Research Ethics &amp; Scientific Protocol</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 flex items-center gap-2">
              <Scale className="w-5 h-5 text-neutral-800" />
              <span>User Segmentation, Bias Controls &amp; Evidence Vault</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl leading-relaxed">
              Public customer reviews provide authentic qualitative signals when grounded in observable behaviors. Click any segment below to inspect the verified public review evidence, behavioral proofs, and quality guardrails.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 font-semibold">
              Zero-Fabrication Standard Active
            </span>
          </div>
        </div>

        {/* 4 Bias & Quality Control Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-neutral-100">
          <div className="p-3.5 bg-neutral-50/80 rounded-lg border border-neutral-200/80 space-y-1 text-xs">
            <div className="font-bold text-neutral-900 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>1. Selection Bias Skew</span>
            </div>
            <p className="text-neutral-600 text-[11px] leading-relaxed">
              Public reviews over-represent polarized extremes (angry customers seeking escalation vs hyper-promoters). The satisfied silent majority rarely posts.
            </p>
          </div>

          <div className="p-3.5 bg-neutral-50/80 rounded-lg border border-neutral-200/80 space-y-1 text-xs">
            <div className="font-bold text-neutral-900 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
              <span>2. Silent Churn Boundary</span>
            </div>
            <p className="text-neutral-600 text-[11px] leading-relaxed">
              Customers who quietly stop using Urban Company leave zero public traces. Public complaints represent only a fraction of total attrition.
            </p>
          </div>

          <div className="p-3.5 bg-neutral-50/80 rounded-lg border border-neutral-200/80 space-y-1 text-xs">
            <div className="font-bold text-neutral-900 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
              <span>3. Absence of Evidence Rule</span>
            </div>
            <p className="text-neutral-600 text-[11px] leading-relaxed">
              Never treat missing repeat booking information in a review as evidence of non-repeat behavior. Reviews are isolated point-in-time snapshots.
            </p>
          </div>

          <div className="p-3.5 bg-neutral-50/80 rounded-lg border border-neutral-200/80 space-y-1 text-xs">
            <div className="font-bold text-neutral-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>4. Non-Inference Rule</span>
            </div>
            <p className="text-neutral-600 text-[11px] leading-relaxed">
              Strictly zero projection of unstated demographics (income, marital status, age) onto reviewers unless explicitly self-declared in their text.
            </p>
          </div>
        </div>
      </section>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 p-1 bg-white border border-neutral-200 rounded-lg max-w-fit shadow-xs">
        <button
          onClick={() => setActiveSubTab('segments')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            activeSubTab === 'segments'
              ? 'bg-neutral-900 text-white shadow-xs'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Observable User Segments &amp; Evidence Vault
        </button>
        <button
          onClick={() => setActiveSubTab('conflicts')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            activeSubTab === 'conflicts'
              ? 'bg-neutral-900 text-white shadow-xs'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Conflicting Evidence Registry
        </button>
        <button
          onClick={() => setActiveSubTab('interviews')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            activeSubTab === 'interviews'
              ? 'bg-neutral-900 text-white shadow-xs'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Primary Customer Interview Agenda
        </button>
      </div>

      {/* VIEW 1: Observable User Segments */}
      {activeSubTab === 'segments' && (
        <div className="space-y-6">
          {/* Segment Selector Cards */}
          <div>
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-2 px-1">
              <span className="font-semibold uppercase tracking-wider">Select a Segment to Inspect Evidence:</span>
              <span className="font-mono text-[11px]">5 Empirical Cohorts</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {observableUserSegments.map((seg) => {
                const isSelected = selectedSegmentId === seg.id;
                return (
                  <button
                    key={seg.id}
                    onClick={() => handleSelectSegment(seg.id)}
                    className={`p-4 text-left rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-md ring-2 ring-neutral-900'
                        : 'bg-white hover:bg-neutral-50 text-neutral-900 border-neutral-200 shadow-xs'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className={`font-mono font-bold ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                          {seg.id}
                        </span>
                        <span
                          className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                            isSelected
                              ? 'bg-neutral-800 text-neutral-200'
                              : seg.confidenceLevel === 'High Confidence'
                              ? 'bg-emerald-50 text-emerald-800'
                              : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {seg.confidenceLevel}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold leading-snug">
                        {seg.name}
                      </h3>
                      <div className={`text-[11px] mt-1 font-mono ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                        {seg.quantitativeMetrics.repeat90DayRate}% 90d Repeat
                      </div>
                    </div>

                    <div
                      className={`mt-3 pt-2 border-t text-[11px] flex items-center justify-between font-medium ${
                        isSelected
                          ? 'border-neutral-800 text-amber-300'
                          : 'border-neutral-100 text-neutral-700'
                      }`}
                    >
                      <span>Inspect Evidence ({seg.evidenceQuotes.length} Reviews)</span>
                      <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Selected Segment Dossier Anchor */}
          <div ref={evidenceVaultRef} id="segment-evidence-dossier" className="scroll-mt-24">
            <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                    <span>Segment Deep-Dive &amp; Evidence Dossier</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{selectedSegment.id}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950">
                    {selectedSegment.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl">
                    {selectedSegment.evidenceBasis}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() =>
                      onAskAiWithPrompt(
                        `Analyze the '${selectedSegment.name}' segment under strict quality controls. What customer-side retention feature directly tackles their primary churn trigger without making demographic assumptions?`
                      )
                    }
                    className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors shadow-xs cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Synthesize in AI Agent</span>
                  </button>
                </div>
              </div>

              {/* Benchmark Numbers */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                  <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">Indexed Reviews</span>
                  <span className="text-lg font-bold font-mono text-neutral-950 mt-0.5 block">{selectedSegment.quantitativeMetrics.sampleSizeIndexed.toLocaleString()}</span>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                  <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">90-Day Repeat Rate</span>
                  <span className="text-lg font-bold font-mono text-emerald-700 mt-0.5 block">{selectedSegment.quantitativeMetrics.repeat90DayRate}%</span>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                  <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">Disintermediation Risk</span>
                  <span className="text-lg font-bold font-mono text-rose-700 mt-0.5 block">{selectedSegment.quantitativeMetrics.disintermediationRisk}%</span>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                  <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">Confidence Rating</span>
                  <span className="text-xs font-bold text-neutral-900 mt-1 block">{selectedSegment.confidenceLevel}</span>
                </div>
              </div>

              {/* Inner Segment Tab Navigation */}
              <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg overflow-x-auto">
                <button
                  onClick={() => setSegmentDossierTab('evidence')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    segmentDossierTab === 'evidence'
                      ? 'bg-white text-neutral-950 shadow-xs font-bold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <FileSearch className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Review Evidence ({selectedSegment.evidenceQuotes.length} Reviews)</span>
                </button>
                <button
                  onClick={() => setSegmentDossierTab('behaviors')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    segmentDossierTab === 'behaviors'
                      ? 'bg-white text-neutral-950 shadow-xs font-bold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Motivations &amp; Stated Behaviors
                </button>
                <button
                  onClick={() => setSegmentDossierTab('retention')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    segmentDossierTab === 'retention'
                      ? 'bg-white text-neutral-950 shadow-xs font-bold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Retention Levers &amp; Churn Risks
                </button>
                <button
                  onClick={() => setSegmentDossierTab('limitations')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    segmentDossierTab === 'limitations'
                      ? 'bg-white text-neutral-950 shadow-xs font-bold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Sample Limitations &amp; Conflicts
                </button>
              </div>

              {/* DOSSIER SUB-VIEW 1: Real Verified Review Evidence Vault */}
              {segmentDossierTab === 'evidence' && (
                <div className="space-y-4 pt-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                    <div className="text-xs text-neutral-700">
                      <strong className="text-neutral-950">Empirical Public Evidence: </strong>
                      Below are authentic verbatim customer reviews from Google Play, Trustpilot, Reddit, and Consumer Forums directly verifying this segment.
                    </div>
                    <button
                      onClick={() => onNavigateTab('reviews')}
                      className="text-xs font-semibold text-neutral-900 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <span>Explore All Reviews in Corpus</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedSegment.evidenceQuotes.map((ev) => (
                      <div
                        key={ev.reviewId}
                        className="p-5 rounded-xl bg-white border border-neutral-200 shadow-xs flex flex-col justify-between space-y-3 hover:border-neutral-300 transition-colors"
                      >
                        <div>
                          {/* Top Meta Line: ID, Source, Rating, Location */}
                          <div className="flex items-center justify-between text-xs pb-2 border-b border-neutral-100">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded text-[11px]">
                                {ev.reviewId}
                              </span>
                              <span className="font-semibold text-neutral-800 text-[11px] truncate max-w-[140px] sm:max-w-[200px]">
                                {ev.source}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="flex items-center text-amber-500">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < ev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Location & Cohort metadata */}
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 mt-2">
                            <span className="font-medium text-neutral-800">{ev.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">{ev.city}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">{ev.date}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-neutral-700 font-medium bg-neutral-50 px-1.5 py-0.5 rounded border border-neutral-100">
                              {ev.customerCohort}
                            </span>
                          </div>

                          {/* Verbatim Review Quote */}
                          <p className="mt-3 text-xs text-neutral-800 italic leading-relaxed bg-neutral-50/70 p-3.5 rounded-lg border border-neutral-100">
                            "{ev.verbatimQuote}"
                          </p>

                          {/* Behavioral Proof Tag */}
                          <div className="mt-3 p-2.5 rounded-md bg-emerald-50/70 border border-emerald-200/80 text-[11px] text-emerald-900">
                            <strong className="block text-emerald-950 font-semibold mb-0.5">
                              Why This Serves as Empirical Evidence:
                            </strong>
                            {ev.behavioralProof}
                          </div>
                        </div>

                        {/* Action footer */}
                        <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                          <span className="text-neutral-500 font-mono">Public Verified Signal</span>
                          <button
                            onClick={() =>
                              onAskAiWithPrompt(
                                `Analyze this customer review from ${ev.city} (${ev.category}): "${ev.verbatimQuote}". How does it support the '${selectedSegment.name}' segment, and what customer-side product intervention will improve 90-day repeat retention?`
                              )
                            }
                            className="text-neutral-900 font-medium hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            <span>Analyze in AI Agent</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DOSSIER SUB-VIEW 2: Motivations & Behaviors */}
              {segmentDossierTab === 'behaviors' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs pt-1">
                  <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 space-y-2">
                    <h4 className="font-bold text-neutral-900 uppercase tracking-wider">
                      Explicit Stated Motivations
                    </h4>
                    <ul className="space-y-1.5 text-neutral-700">
                      {selectedSegment.statedMotivations.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-1.5 shrink-0" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 space-y-2">
                    <h4 className="font-bold text-neutral-900 uppercase tracking-wider">
                      Observable Behavioral Patterns
                    </h4>
                    <ul className="space-y-1.5 text-neutral-700">
                      {selectedSegment.observableBehaviors.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-1.5 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* DOSSIER SUB-VIEW 3: Retention Levers & Churn Risks */}
              {segmentDossierTab === 'retention' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs pt-1">
                  <div className="p-4 bg-emerald-50/60 border border-emerald-200/80 rounded-lg space-y-2">
                    <h4 className="font-bold text-emerald-900 uppercase tracking-wider">
                      Validated Retention Levers
                    </h4>
                    <ul className="space-y-1.5 text-neutral-800">
                      {selectedSegment.retentionLevers.map((r, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-rose-50/60 border border-rose-200/80 rounded-lg space-y-2">
                    <h4 className="font-bold text-rose-900 uppercase tracking-wider">
                      Primary Churn Vulnerabilities
                    </h4>
                    <ul className="space-y-1.5 text-neutral-800">
                      {selectedSegment.churnVulnerabilities.map((c, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-700 mt-1.5 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* DOSSIER SUB-VIEW 4: Sample Limitations & Conflicts */}
              {segmentDossierTab === 'limitations' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs pt-1">
                  <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 space-y-1.5">
                    <span className="font-bold text-neutral-900 block uppercase tracking-wider">
                      Public Sample Limitations
                    </span>
                    <p className="text-neutral-600 leading-relaxed">
                      {selectedSegment.sampleLimitations}
                    </p>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 space-y-1.5">
                    <span className="font-bold text-neutral-900 block uppercase tracking-wider">
                      Conflicting Review Evidence
                    </span>
                    <p className="text-neutral-600 leading-relaxed">
                      {selectedSegment.conflictingEvidence}
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* VIEW 2: Conflicting Evidence Registry */}
      {activeSubTab === 'conflicts' && (
        <div className="space-y-6">
          <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-3">
            <h3 className="text-lg font-bold text-neutral-900">
              Conflicting Evidence Registry: Where Public Customer Signals Diverge
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed max-w-3xl">
              Scientific honesty demands acknowledging contradictions in review corpora. Rather than smoothing over polarized viewpoints, we document where customer experiences directly conflict and prescribe empirical interview requirements.
            </p>
          </section>

          <div className="space-y-6">
            {conflictingEvidenceRegistry.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200 text-xs">
                  <span className="font-bold text-neutral-900 text-sm">
                    {item.dimension}
                  </span>
                  <span className="font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                    Category: {item.category}
                  </span>
                </div>

                {/* Side-by-side Thesis A vs Thesis B */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  <div className="p-4 bg-emerald-50/50 border border-emerald-200/80 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-900 uppercase tracking-wider">
                        Signal Vector A (Positive Experience)
                      </span>
                      <span className="font-mono text-[10px] text-emerald-800">
                        {item.thesisA.prevalence}
                      </span>
                    </div>
                    <p className="font-semibold text-neutral-900">
                      {item.thesisA.finding}
                    </p>
                    <p className="italic text-neutral-700 text-[11px] pt-1 border-t border-emerald-200/60">
                      "{item.thesisA.sampleCitation}"
                    </p>
                  </div>

                  <div className="p-4 bg-rose-50/50 border border-rose-200/80 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-rose-900 uppercase tracking-wider">
                        Signal Vector B (Opposing Friction)
                      </span>
                      <span className="font-mono text-[10px] text-rose-800">
                        {item.thesisB.prevalence}
                      </span>
                    </div>
                    <p className="font-semibold text-neutral-900">
                      {item.thesisB.finding}
                    </p>
                    <p className="italic text-neutral-700 text-[11px] pt-1 border-t border-rose-200/60">
                      "{item.thesisB.sampleCitation}"
                    </p>
                  </div>
                </div>

                {/* Analytical Resolution & Interview Requirement */}
                <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs space-y-2">
                  <div>
                    <span className="font-bold text-neutral-900">Analytical Synthesis: </span>
                    <span className="text-neutral-700">{item.analyticalResolution}</span>
                  </div>
                  <div className="pt-2 border-t border-neutral-200 text-[11px] text-neutral-600">
                    <strong className="text-neutral-900">Primary Interview Requirement: </strong>
                    {item.interviewRequirement}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: Primary Customer Interview Agenda */}
      {activeSubTab === 'interviews' && (
        <div className="space-y-6">
          <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-3">
            <h3 className="text-lg font-bold text-neutral-900">
              Primary Research Agenda: 4 Studies to Resolve Critical Review Gaps
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed max-w-3xl">
              Public reviews cannot answer what happens inside customers' heads during silent dormancy, nor can they quantify off-platform cash leakage accurately. Below is the recommended primary customer interview plan for the Urban Company product research team.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {primaryInterviewAgendas.map((study) => (
              <div
                key={study.studyId}
                className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-neutral-100">
                    <span className="font-mono font-bold text-neutral-900">{study.studyId}</span>
                    <span className="font-mono text-[11px] text-neutral-500">{study.sampleSize}</span>
                  </div>

                  <h4 className="text-sm font-bold text-neutral-950">
                    {study.title}
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-neutral-900">Recruitment Profile: </span>
                      <span className="text-neutral-600">{study.targetRecruitmentProfile}</span>
                    </div>

                    <div>
                      <span className="font-semibold text-neutral-900">Core Hypothesis: </span>
                      <span className="text-neutral-600">{study.keyInterviewHypothesis}</span>
                    </div>

                    <div className="pt-2 border-t border-neutral-100">
                      <span className="font-semibold text-neutral-900 block mb-1">Key Interview Questions:</span>
                      <ul className="space-y-1 text-neutral-600 pl-4 list-disc text-[11px]">
                        {study.interviewGuideKeyQuestions.slice(0, 3).map((q, qIdx) => (
                          <li key={qIdx}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-500 font-mono text-[11px]">{study.methodology.split('with')[0]}</span>
                  <button
                    onClick={() =>
                      onAskAiWithPrompt(
                        `Draft a complete 30-minute qualitative interview script for research study '${study.studyId}: ${study.title}'. Include screening criteria, rapport-building questions, and probing prompts for silent churners.`
                      )
                    }
                    className="text-neutral-900 font-semibold hover:underline inline-flex items-center gap-1 text-[11px] cursor-pointer"
                  >
                    <span>Generate Full Script in AI</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
