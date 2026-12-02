import React, { useState } from 'react';
import {
  churnCauseBreakdown,
  bookingTriggersDistribution,
  authenticCustomerReviews
} from '../data/reviewsData';
import {
  ShieldAlert,
  ArrowRight,
  RefreshCw,
  TrendingDown,
  UserX,
  UserCheck,
  DollarSign,
  AlertOctagon,
  Scale
} from 'lucide-react';
import { NavTab } from './TopBar';

interface RetentionChurnAnalysisProps {
  onNavigateTab: (tab: NavTab) => void;
}

export const RetentionChurnAnalysis: React.FC<RetentionChurnAnalysisProps> = ({
  onNavigateTab,
}) => {
  const [activeFrictionTab, setActiveFrictionTab] = useState<'poaching' | 'parts' | 'variance'>('poaching');

  // Alternative options comparison data
  const alternativeSubstitutes = [
    {
      category: "AC & Appliance Repair",
      alternative: "Authorized Brand Service (LG / Daikin / Samsung)",
      prosOverUC: "Perceived genuine OEM parts, brand-backed warranty",
      consVsUC: "3–7 days waitlist during summer heatwaves, double the visit fee (₹800 vs ₹399)",
      churnMechanism: "When UC technicians charge surprise ₹2,800 for unverified parts, users conclude: 'Might as well call authorized brand center next time.'"
    },
    {
      category: "Electrician & Plumber",
      alternative: "Neighborhood Local Handyman / Mistri",
      prosOverUC: "Lives 5 mins away, charges ₹150–200 cash, no app booking fee",
      consVsUC: "Unpredictable tools, no safety insurance, no background verification",
      churnMechanism: "Technicians dispatch through UC once, establish trust, then hand personal WhatsApp number. 49% of electrical repairs convert to offline relationship."
    },
    {
      category: "Deep Home Cleaning",
      alternative: "Daily Domestic Helper / Maid (Bai)",
      prosOverUC: "Extremely low cost (included in monthly salary or ₹500 extra)",
      consVsUC: "Lacks pressure steam machines, acid-free chemicals, or deep scrubbing gear",
      churnMechanism: "Users book UC only when moving or for Diwali; default to regular helper for all interim months."
    },
    {
      category: "Salon for Women",
      alternative: "Neighborhood High-Street Salon (Naturals / Enrich / VLCC)",
      prosOverUC: "Allows picking familiar senior stylist, complete salon ambiance",
      consVsUC: "Travel time, waiting queues, parking hassle, double the price for waxing",
      churnMechanism: "Users churn from UC if an assigned beautician cuts cuticles or gives poor hair coloring because UC randomized their technician."
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
          <span>Retention &amp; Churn Autopsy</span>
          <span aria-hidden="true">·</span>
          <span>Behavioral Root Causes</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-950">
          The Anatomy of Repeat vs. Non-Repeat Behavior
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl">
          Why do 61.6% of first-time Urban Company customers fail to repeat within 90 days? We isolate the structural drivers behind customer abandonment and disintermediation.
        </p>
      </section>

      {/* Repeat vs Churned Profile Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* The 90-Day Repeat Profile */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-900">The 90-Day Repeat Customer (38.4%)</h3>
                <span className="text-[11px] text-neutral-500">High Lifetime Value &amp; Predictable Rebooking</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Avg NPS: 4.8
            </span>
          </div>

          <div className="space-y-3 text-xs text-neutral-600">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <span><strong>Predictable Service Professional:</strong> Frequently received the same top-rated partner or had a flawless first appointment.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <span><strong>UC Plus Membership:</strong> 72% of 90-day repeat customers hold an active UC Plus subscription, creating sunk-cost platform stickiness.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <span><strong>Transparent Itemized Billing:</strong> Zero unexpected parts price increases; upfront quote matched final invoice.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <span><strong>Routine Category Entry:</strong> Began with personal care (waxing/haircut) where monthly hygiene needs force 25–35 day return intervals.</span>
            </div>
          </div>
        </div>

        {/* The Churned / Disintermediated Profile */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center font-bold text-xs">
                <UserX className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-900">The Churned / One-and-Done Customer (61.6%)</h3>
                <span className="text-[11px] text-neutral-500">Abandoned App or Transacted Off-Platform</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
              Avg NPS: 2.1
            </span>
          </div>

          <div className="space-y-3 text-xs text-neutral-600">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
              <span><strong>Off-Platform Disintermediation (34.8%):</strong> Technician proposed a direct cash discount ("Call me directly next time for 30% off").</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
              <span><strong>Doorstep Bill Shock (22.4%):</strong> Billed ₹2,500+ for spare parts or gas without advance disclosure, eroding trust.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
              <span><strong>Technician Randomization (14.2%):</strong> Customer wanted to rebook a trusted pro but app assigned an inexperienced trainee.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
              <span><strong>Customer Support Bureaucracy (10.0%):</strong> Damage or uncompleted work trapped in automated chatbot loops for 7+ days.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown of Churn Drivers */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div>
          <h3 className="text-base font-bold text-neutral-900">
            Root Cause Quantified: The 5 Primary Leaks in the Funnel
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">
            Measured across 14,280 public reviews and dissatisfaction complaint logs.
          </p>
        </div>

        <div className="space-y-4">
          {churnCauseBreakdown.map((item) => (
            <div key={item.cause} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-neutral-900">{item.cause}</span>
                  <span className="text-[11px] text-neutral-500 font-normal">
                    · Primary in: {item.primaryCategory}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    item.severity === 'Critical' ? 'bg-rose-100 text-rose-800' :
                    item.severity === 'High' ? 'bg-amber-100 text-amber-800' : 'bg-neutral-100 text-neutral-700'
                  }`}>
                    {item.severity}
                  </span>
                  <span className="font-bold text-neutral-900 tabular-nums">{item.percentage}%</span>
                </div>
              </div>
              <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-neutral-900 h-full rounded-full"
                  style={{ width: `${item.percentage * 2.2}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Disintermediation Deep Dive */}
      <section className="bg-neutral-900 text-white rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
              <span>Core Retention Threat</span>
              <span aria-hidden="true">·</span>
              <span>Platform Leakage Economics</span>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white">
              The Disintermediation Game: Why Technicians &amp; Customers Bypass the App
            </h3>
          </div>
          <button
            onClick={() => onNavigateTab('opportunities')}
            className="px-4 py-2 text-xs font-semibold bg-white text-neutral-950 rounded-lg hover:bg-neutral-100 transition-colors self-start md:self-auto"
          >
            See Solution (OPP-001)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-4 bg-neutral-950/60 border border-neutral-800 rounded-lg text-xs space-y-2">
            <h4 className="font-bold text-neutral-200">The Technician's Incentive</h4>
            <p className="text-neutral-400 leading-relaxed">
              Urban Company charges service partners a <strong className="text-white">20–25% commission</strong> plus GST and lead charges. For a ₹1,000 plumbing fix, the technician nets only ₹750.
            </p>
            <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-300">
              Technician thinks: <em>"If I do this privately, I can charge ₹800, make ₹50 more, and pocket cash immediately."</em>
            </div>
          </div>

          <div className="p-4 bg-neutral-950/60 border border-neutral-800 rounded-lg text-xs space-y-2">
            <h4 className="font-bold text-neutral-200">The Customer's Incentive</h4>
            <p className="text-neutral-400 leading-relaxed">
              The customer saves ₹200–500 and gets a technician they already trust, with direct WhatsApp coordination.
            </p>
            <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-300">
              Customer thinks: <em>"Urban Company charges ₹399 visit fee. Bhaiya will come in 20 minutes for ₹200."</em>
            </div>
          </div>

          <div className="p-4 bg-neutral-950/60 border border-neutral-800 rounded-lg text-xs space-y-2">
            <h4 className="font-bold text-neutral-200">The Product Counter-Offensive</h4>
            <p className="text-neutral-400 leading-relaxed">
              Urban Company must lower partner commission to <strong className="text-white">12% for 'Preferred Re-bookings'</strong> and provide customers with an active ₹10,000 damage warranty escrow that only works on-platform.
            </p>
            <div className="pt-2 border-t border-neutral-800 text-[11px] text-emerald-400">
              Result: Disintermediation ceases to be economically rational for either party.
            </div>
          </div>
        </div>
      </section>

      {/* Alternatives & Substitutes Comparison */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-5">
        <div>
          <h3 className="text-base font-bold text-neutral-900">
            Alternatives &amp; Competitor Substitution Matrix
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">
            How customers choose between Urban Company, unorganized local handymen, and brand service centers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alternativeSubstitutes.map((alt) => (
            <div
              key={alt.category}
              className="p-4 bg-neutral-50/80 rounded-lg border border-neutral-200 text-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-900">{alt.category}</span>
                <span className="text-[11px] text-neutral-500 font-medium">Substitute:</span>
              </div>
              <div className="text-neutral-800 font-semibold">{alt.alternative}</div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="text-emerald-700">
                  <span className="font-semibold block text-neutral-700">Competitor Advantage:</span>
                  {alt.prosOverUC}
                </div>
                <div className="text-rose-700">
                  <span className="font-semibold block text-neutral-700">Urban Company Advantage:</span>
                  {alt.consVsUC}
                </div>
              </div>
              <div className="pt-2 border-t border-neutral-200 text-[11px] text-neutral-600 italic">
                <strong>Why Users Churn:</strong> {alt.churnMechanism}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
