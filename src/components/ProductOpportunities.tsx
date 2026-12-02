import React, { useState } from 'react';
import { productOpportunities, ProductOpportunity } from '../data/productOpportunities';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Shield,
  Layers,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  Quote,
  Target
} from 'lucide-react';
import { NavTab } from './TopBar';

interface ProductOpportunitiesProps {
  onNavigateTab: (tab: NavTab) => void;
}

export const ProductOpportunities: React.FC<ProductOpportunitiesProps> = ({
  onNavigateTab,
}) => {
  const [selectedOpportunity, setSelectedOpportunity] = useState<ProductOpportunity>(
    productOpportunities[0]
  );

  // Interactive Retention ROI Simulator state
  const [monthlyBookings, setMonthlyBookings] = useState<number>(500000);
  const [avgTicket, setAvgTicket] = useState<number>(1450);
  const [selectedOppIds, setSelectedOppIds] = useState<string[]>([
    'OPP-001',
    'OPP-002',
    'OPP-003',
  ]);

  const toggleOpportunity = (id: string) => {
    if (selectedOppIds.includes(id)) {
      setSelectedOppIds(selectedOppIds.filter((item) => item !== id));
    } else {
      setSelectedOppIds([...selectedOppIds, id]);
    }
  };

  // Calculate blended uplift
  const totalUpliftPercentage = selectedOppIds.reduce((sum, id) => {
    const opp = productOpportunities.find((o) => o.id === id);
    if (!opp) return sum;
    const numeric = parseFloat(opp.expectedRepeatUplift.replace('+', '').replace('%', ''));
    // Diminishing returns formula
    return sum + numeric * 0.75;
  }, 0);

  const baselineQuarterlyRepeats = monthlyBookings * 3 * 0.384;
  const simulatedRepeats = monthlyBookings * 3 * (0.384 + totalUpliftPercentage / 100);
  const incrementalBookingsPerQuarter = Math.round(simulatedRepeats - baselineQuarterlyRepeats);
  const incrementalRevenueQuarterlyCr = (
    (incrementalBookingsPerQuarter * avgTicket) /
    10000000
  ).toFixed(2);

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Customer-Side Product Strategy</span>
              <span aria-hidden="true">·</span>
              <span>90-Day Retention Engineering</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950">
              6 High-Impact Product Interventions for 90-Day Repeat
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl">
              Concrete customer-facing features directly addressing the core friction points discovered in authentic public reviews: technician disintermediation, spare parts distrust, and episodic drop-offs.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('executive-report')}
            className="px-4 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors self-start md:self-auto shrink-0"
          >
            Export in Executive Dossier
          </button>
        </div>
      </section>

      {/* Interactive 90-Day Retention ROI Simulator */}
      <section className="bg-neutral-900 text-white rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span>Retention Financial Impact Modeling</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              90-Day Retention Impact &amp; Quarterly GMV Calculator
            </h3>
          </div>
          <div className="text-xs text-neutral-400">
            Select initiatives below to model compound platform gains.
          </div>
        </div>

        {/* Sliders and Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-neutral-400">Monthly Booking Volume:</span>
                <span className="font-mono text-white font-bold">{monthlyBookings.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="100000"
                max="1500000"
                step="50000"
                value={monthlyBookings}
                onChange={(e) => setMonthlyBookings(parseInt(e.target.value, 10))}
                className="w-full accent-white h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-neutral-400">Average Ticket Size (₹):</span>
                <span className="font-mono text-white font-bold">₹{avgTicket}</span>
              </div>
              <input
                type="range"
                min="600"
                max="3500"
                step="50"
                value={avgTicket}
                onChange={(e) => setAvgTicket(parseInt(e.target.value, 10))}
                className="w-full accent-white h-1.5 bg-neutral-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Feature Checkboxes */}
          <div className="space-y-2 border-l border-neutral-800 pl-4 md:pl-6 text-xs">
            <span className="font-semibold text-neutral-300 block mb-1">Active Initiatives in Model:</span>
            {productOpportunities.map((opp) => {
              const active = selectedOppIds.includes(opp.id);
              return (
                <label
                  key={opp.id}
                  className="flex items-center gap-2 cursor-pointer text-neutral-300 hover:text-white"
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleOpportunity(opp.id)}
                    className="rounded accent-white"
                  />
                  <span className="truncate">{opp.title}</span>
                  <span className="text-emerald-400 font-mono text-[10px] ml-auto">
                    {opp.expectedRepeatUplift}
                  </span>
                </label>
              );
            })}
          </div>

          {/* Output KPIs */}
          <div className="p-4 bg-neutral-950/70 border border-neutral-800 rounded-lg flex flex-col justify-between">
            <div>
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider font-semibold block">
                Model Output (Quarterly)
              </span>
              <div className="mt-2 space-y-2">
                <div>
                  <div className="text-xs text-neutral-400">Blended 90d Repeat Uplift:</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400">
                    +{totalUpliftPercentage.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-xs text-neutral-400">Incremental Quarterly Bookings:</div>
                  <div className="text-lg font-bold font-mono text-white">
                    +{incrementalBookingsPerQuarter.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-800">
              <span className="text-[11px] text-neutral-400 block">Gross Revenue Impact:</span>
              <span className="text-xl font-bold font-mono text-white">
                ₹{incrementalRevenueQuarterlyCr} Crores / Qtr
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of 6 Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productOpportunities.map((opp) => {
          const isSelected = selectedOpportunity.id === opp.id;
          return (
            <div
              key={opp.id}
              onClick={() => setSelectedOpportunity(opp)}
              className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-neutral-50 border-neutral-900 ring-1 ring-neutral-900 shadow-sm'
                  : 'bg-white border-neutral-200 hover:border-neutral-300 shadow-xs'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-neutral-500">{opp.id}</span>
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold text-[11px]">
                      {opp.expectedRepeatUplift} 90d
                    </span>
                    <span className="text-neutral-600 bg-neutral-100 px-1.5 py-0.5 rounded text-[10px]">
                      {opp.implementationComplexity} Effort
                    </span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                  {opp.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {opp.tagline}
                </p>

                <div className="pt-2 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-1">
                  <div>
                    <span className="font-medium text-neutral-700">Target Verticals:</span>{' '}
                    {opp.targetCategory}
                  </div>
                  <div>
                    <span className="font-medium text-neutral-700">Poaching Impact:</span>{' '}
                    <span className="text-emerald-700 font-semibold">{opp.disintermediationReduction}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-neutral-900">
                <span>View Full Spec</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Opportunity Detailed Specification Drawer */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Detailed Product Specification</span>
              <span aria-hidden="true">·</span>
              <span>{selectedOpportunity.id}</span>
            </div>
            <h3 className="text-xl font-bold text-neutral-950">
              {selectedOpportunity.title}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              {selectedOpportunity.tagline}
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-lg border border-emerald-200">
              Uplift: {selectedOpportunity.expectedRepeatUplift}
            </span>
            <span className="bg-neutral-100 text-neutral-800 font-medium px-3 py-1.5 rounded-lg">
              Lead Time: {selectedOpportunity.timeToImpactWeeks} weeks
            </span>
          </div>
        </div>

        {/* Problem vs Insight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-4 bg-rose-50/60 border border-rose-200/80 rounded-lg space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-rose-800 block">
              The Churn Friction Discovered
            </span>
            <p className="text-neutral-700 leading-relaxed">
              {selectedOpportunity.problemStatement}
            </p>
          </div>

          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-neutral-700 block">
              Underlying Consumer Psychology
            </span>
            <p className="text-neutral-700 leading-relaxed">
              {selectedOpportunity.consumerInsight}
            </p>
          </div>
        </div>

        {/* The Proposed Customer Experience Workflow */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
            Proposed Customer-Side Workflow &amp; Mechanics
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedOpportunity.proposedSolution.customerWorkflow.map((step, idx) => (
              <div
                key={idx}
                className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs space-y-1"
              >
                <div className="w-5 h-5 rounded-full bg-neutral-900 text-white flex items-center justify-center font-mono text-[10px] font-bold">
                  {idx + 1}
                </div>
                <p className="text-neutral-800 pt-1 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Incentive & Trust Enabler */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1">
            <span className="font-bold text-neutral-900 block">
              Service Partner Incentive Alignment
            </span>
            <p className="text-neutral-600 leading-relaxed">
              {selectedOpportunity.proposedSolution.partnerIncentive}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1">
            <span className="font-bold text-neutral-900 block">
              Platform Trust Enabler
            </span>
            <p className="text-neutral-600 leading-relaxed">
              {selectedOpportunity.proposedSolution.trustEnabler}
            </p>
          </div>
        </div>

        {/* Verbatim Grounding Quote */}
        <div className="p-4 rounded-lg bg-neutral-50/80 border border-neutral-200 text-xs flex items-start gap-3">
          <Quote className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="italic text-neutral-700 leading-relaxed">
              "{selectedOpportunity.sampleCustomerQuote.quote}"
            </p>
            <span className="block font-mono text-[11px] text-neutral-500">
              — {selectedOpportunity.sampleCustomerQuote.attribution}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
