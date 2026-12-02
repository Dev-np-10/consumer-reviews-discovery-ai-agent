import React, { useState } from 'react';
import {
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  Users,
  ShieldAlert,
  ArrowUpRight,
  Layers,
  ChevronRight,
  Sparkles,
  Calendar
} from 'lucide-react';
import {
  seasonalTrends,
  cohortDropoffData,
  bookingTriggersDistribution,
  churnCauseBreakdown,
  categoryMetrics
} from '../data/reviewsData';
import { NavTab } from './TopBar';

interface OverviewDashboardProps {
  onNavigateTab: (tab: NavTab) => void;
  onFilterCategory: (category: string) => void;
  onFilterCity: (city: string) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  onNavigateTab,
  onFilterCategory,
  onFilterCity,
}) => {
  const [activeTrendMetric, setActiveTrendMetric] = useState<
    'total' | 'ac' | 'cleaning' | 'salon' | 'disintermediation'
  >('total');

  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // SVG Chart Dimensions
  const chartWidth = 900;
  const chartHeight = 240;
  const paddingX = 40;
  const paddingY = 30;

  // Max values for normalization
  const maxVolume = 320;
  const pointsCount = seasonalTrends.length;

  const getMetricValue = (index: number) => {
    const pt = seasonalTrends[index];
    switch (activeTrendMetric) {
      case 'ac':
        return pt.acRepairVolume;
      case 'cleaning':
        return pt.deepCleaningVolume;
      case 'salon':
        return pt.salonWomenVolume;
      case 'disintermediation':
        return pt.disintermediationSpikeIndex;
      default:
        return pt.totalBookingsIndex;
    }
  };

  const getCoordinates = (index: number, val: number) => {
    const x = paddingX + (index / (pointsCount - 1)) * (chartWidth - paddingX * 2);
    const y = chartHeight - paddingY - (val / maxVolume) * (chartHeight - paddingY * 2);
    return { x, y };
  };

  // Generate SVG path string
  const pathD = seasonalTrends.reduce((acc, _, index) => {
    const val = getMetricValue(index);
    const { x, y } = getCoordinates(index, val);
    return `${acc} ${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }, '');

  // Generate Area SVG path
  const areaD = `${pathD} L ${chartWidth - paddingX} ${chartHeight - paddingY} L ${paddingX} ${chartHeight - paddingY} Z`;

  // Secondary path: Repeat bookings trajectory
  const repeatPathD = seasonalTrends.reduce((acc, pt, index) => {
    const { x, y } = getCoordinates(index, pt.repeatBookingsIndex);
    return `${acc} ${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }, '');

  return (
    <div className="space-y-8">
      {/* Executive Briefing Banner */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
              <span>Executive Research Dossier</span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-900">Consumer Behaviour &amp; Retention Division</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 tracking-tight leading-tight">
              Decoding the 90-Day Retention Curve across Urban Company Services
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Analysis of <span className="font-semibold text-neutral-900">14,280+ verified public consumer reviews</span> and discussions reveals a stark bifurcation: Personal care routines achieve <span className="font-semibold text-neutral-900">58% 90-day repeat</span>, while home appliances and cleaning drop to <span className="font-semibold text-neutral-900">23–28%</span> due to post-service spare-parts friction and off-platform technician disintermediation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <button
              onClick={() => onNavigateTab('ai-agent')}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 transition-colors shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Query Discovery Agent</span>
            </button>
            <button
              onClick={() => onNavigateTab('opportunities')}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>View 6 Retention Opportunities</span>
            </button>
          </div>
        </div>

        {/* Core Benchmark KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-7 pt-7 border-t border-neutral-100">
          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">Indexed Reviews &amp; Threads</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">14,280</div>
            <div className="text-[11px] text-neutral-500 mt-1 flex items-center gap-1">
              <span>Google Play, Reddit, Trustpilot</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">90-Day Repeat Baseline</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">38.4%</div>
            <div className="text-[11px] text-emerald-600 mt-1 font-medium flex items-center gap-1">
              <span>+11.8% Opportunity Potential</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">Disintermediation Risk</div>
            <div className="text-2xl font-bold text-rose-600 font-mono tabular-nums mt-1">34.8%</div>
            <div className="text-[11px] text-neutral-500 mt-1">
              <span>Technician off-app cash offer</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">Parts Surprise Churn</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">22.4%</div>
            <div className="text-[11px] text-neutral-500 mt-1">
              <span>Doorstep quote inflation</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100 col-span-2 sm:col-span-1">
            <div className="text-[11px] font-medium text-neutral-500">Average Platform NPS</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">4.18<span className="text-sm font-normal text-neutral-400">/5</span></div>
            <div className="text-[11px] text-neutral-500 mt-1">
              <span>71% 5-Star · 18% 1-Star</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Trends & Trajectory Section */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Temporal Dynamics</span>
              <span aria-hidden="true">·</span>
              <span>Jan 2024 - Dec 2024</span>
            </div>
            <h3 className="text-lg font-bold text-neutral-900">
              Seasonal Booking Velocity &amp; Repeat Trajectory
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Correlating extreme climatic spikes (summer heatwaves, monsoons, Diwali) with repeat behavior and disintermediation risks.
            </p>
          </div>

          {/* Metric Selector Tabs */}
          <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg self-start sm:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTrendMetric('total')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTrendMetric === 'total'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Overall Index
            </button>
            <button
              onClick={() => setActiveTrendMetric('ac')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTrendMetric === 'ac'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              AC Repair
            </button>
            <button
              onClick={() => setActiveTrendMetric('cleaning')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTrendMetric === 'cleaning'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Deep Cleaning
            </button>
            <button
              onClick={() => setActiveTrendMetric('salon')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTrendMetric === 'salon'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Salon Routine
            </button>
            <button
              onClick={() => setActiveTrendMetric('disintermediation')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTrendMetric === 'disintermediation'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Disintermediation Spike
            </button>
          </div>
        </div>

        {/* Responsive Line Graph */}
        <div className="relative w-full overflow-hidden bg-neutral-50/60 rounded-xl p-4 border border-neutral-100">
          <div className="flex items-center justify-between text-xs text-neutral-500 mb-2 px-2">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-neutral-900 inline-block"></span>
                <span className="font-medium text-neutral-800">
                  {activeTrendMetric === 'total' && 'Total Service Volume Index'}
                  {activeTrendMetric === 'ac' && 'AC Repair Surge (Peak Summer 290)'}
                  {activeTrendMetric === 'cleaning' && 'Deep Cleaning Surge (Diwali 285)'}
                  {activeTrendMetric === 'salon' && 'Women Salon Routine Volume'}
                  {activeTrendMetric === 'disintermediation' && 'Off-Platform Risk Index'}
                </span>
              </span>
              <span className="flex items-center gap-1.5 text-neutral-500">
                <span className="w-3 h-0.5 border-t border-dashed border-neutral-400 inline-block"></span>
                <span>90-Day Repeat Trajectory Index</span>
              </span>
            </div>
            <span className="font-mono text-[11px] text-neutral-400">Baseline Jan = 100</span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-auto min-w-[650px] overflow-visible"
            >
              {/* Grid Lines */}
              {[60, 120, 180, 240, 300].map((val) => {
                const y = chartHeight - paddingY - (val / maxVolume) * (chartHeight - paddingY * 2);
                return (
                  <g key={val}>
                    <line
                      x1={paddingX}
                      y1={y}
                      x2={chartWidth - paddingX}
                      y2={y}
                      stroke="#e5e7eb"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={paddingX - 10}
                      y={y + 3}
                      fontSize="9"
                      fill="#9ca3af"
                      textAnchor="end"
                      fontFamily="monospace"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Area Gradient */}
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#171717" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#171717" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Shaded Area */}
              <path d={areaD} fill="url(#trendGradient)" />

              {/* Primary Curve */}
              <path
                d={pathD}
                fill="none"
                stroke="#171717"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Repeat Benchmark Curve (Dashed) */}
              <path
                d={repeatPathD}
                fill="none"
                stroke="#9ca3af"
                strokeWidth="1.8"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />

              {/* Data Points */}
              {seasonalTrends.map((pt, index) => {
                const val = getMetricValue(index);
                const { x, y } = getCoordinates(index, val);
                const isHovered = hoveredPoint === index;

                return (
                  <g key={pt.month} onMouseEnter={() => setHoveredPoint(index)} onMouseLeave={() => setHoveredPoint(null)}>
                    {/* Vertical guideline on hover */}
                    {isHovered && (
                      <line
                        x1={x}
                        y1={paddingY}
                        x2={x}
                        y2={chartHeight - paddingY}
                        stroke="#000000"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                    )}

                    <circle
                      cx={x}
                      cy={y}
                      r={isHovered ? 5.5 : 3.5}
                      className="cursor-pointer transition-all duration-150"
                      fill={isHovered ? "#ffffff" : "#171717"}
                      stroke="#171717"
                      strokeWidth={isHovered ? 3 : 1}
                    />

                    {/* Month Labels */}
                    <text
                      x={x}
                      y={chartHeight - 8}
                      fontSize="10"
                      fill="#6b7280"
                      textAnchor="middle"
                      fontWeight={isHovered ? "600" : "400"}
                    >
                      {pt.month.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Tooltip Card */}
          {hoveredPoint !== null ? (
            <div className="mt-3 p-3 bg-white border border-neutral-200 rounded-lg text-xs shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-bold text-neutral-900">{seasonalTrends[hoveredPoint].month}:</span>
                <span className="text-neutral-700">{seasonalTrends[hoveredPoint].keyTriggerEvent}</span>
              </div>
              <div className="flex items-center gap-4 font-mono">
                <span>Value: <strong className="text-neutral-900">{getMetricValue(hoveredPoint)}</strong></span>
                <span>Repeat Index: <strong className="text-neutral-900">{seasonalTrends[hoveredPoint].repeatBookingsIndex}</strong></span>
                <span>Poaching Risk: <strong className="text-rose-600">{seasonalTrends[hoveredPoint].disintermediationSpikeIndex}</strong></span>
              </div>
            </div>
          ) : (
            <div className="mt-3 text-[11px] text-neutral-500 text-center">
              Hover over data points to inspect monthly triggers, festive volumes, and disintermediation indices.
            </div>
          )}
        </div>
      </section>

      {/* Cohort Retention Drop-off & Booking Triggers Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Retention Drop-Off Curves */}
        <section className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Cohort Progression
              </span>
              <span className="text-xs text-neutral-500 font-mono">Day 0 to Day 180</span>
            </div>
            <h3 className="text-base font-bold text-neutral-900">
              90-Day Repeat Trajectory by Service Category
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Personal grooming exhibits consistent compound repeat, whereas appliance repair faces an acute cliff after Day 30 without proactive maintenance prompts.
            </p>

            <div className="mt-6 space-y-4">
              {categoryMetrics.slice(0, 5).map((cat) => (
                <div key={cat.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        onFilterCategory(cat.category);
                        onNavigateTab('categories');
                      }}
                      className="font-medium text-neutral-900 hover:underline flex items-center gap-1"
                    >
                      <span>{cat.category}</span>
                      <ChevronRight className="w-3 h-3 text-neutral-400" />
                    </button>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-neutral-500 text-[11px]">Ticket: ₹{cat.averageTicketINR}</span>
                      <span className="font-semibold text-neutral-900 tabular-nums">{cat.repeat90DayRate}% repeat</span>
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden flex">
                    <div
                      className={`h-full rounded-full ${
                        cat.repeat90DayRate >= 50
                          ? 'bg-neutral-900'
                          : cat.repeat90DayRate >= 30
                          ? 'bg-neutral-600'
                          : 'bg-neutral-400'
                      }`}
                      style={{ width: `${cat.repeat90DayRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <span>Critical Retention Window: <strong>Day 21 - Day 45</strong></span>
            <button
              onClick={() => onNavigateTab('retention')}
              className="text-neutral-900 font-medium hover:underline inline-flex items-center gap-1"
            >
              Deep Dive Retention <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </section>

        {/* Booking Triggers vs Post-Service Realities */}
        <section className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Consumer Psychology
              </span>
              <span className="text-xs text-neutral-500 font-mono">14,280 Public Signals</span>
            </div>
            <h3 className="text-base font-bold text-neutral-900">
              Primary Booking Triggers &amp; Conversion Rates
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Routine personal resets generate the highest 90-day retention (56.2%), while panic emergency repairs convert at barely 28.4%.
            </p>

            <div className="mt-6 space-y-3">
              {bookingTriggersDistribution.map((trig) => (
                <div
                  key={trig.trigger}
                  className="p-3 bg-neutral-50 rounded-lg border border-neutral-100 flex items-center justify-between text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="font-semibold text-neutral-900">{trig.trigger}</div>
                    <div className="text-[11px] text-neutral-500">Dominant: {trig.topCategory}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-neutral-900 font-mono tabular-nums">{trig.percentage}%</div>
                    <div className="text-[11px] text-emerald-600 font-medium font-mono">{trig.conversion90Day} 90d repeat</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <span>#1 Churn Cause: <strong>Off-Platform Disintermediation (34.8%)</strong></span>
            <button
              onClick={() => onNavigateTab('reviews')}
              className="text-neutral-900 font-medium hover:underline inline-flex items-center gap-1"
            >
              Explore Verbatim Reviews <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </section>
      </div>

      {/* Strategic Analyst Takeaways */}
      <section className="bg-neutral-900 text-white rounded-xl p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
          <span>Principal Research Observations</span>
          <span aria-hidden="true">·</span>
          <span>Retention Diagnosis</span>
        </div>
        <h3 className="text-xl font-bold tracking-tight text-white mb-4">
          Four Structural Leaks Inhibiting Urban Company's 90-Day Retention
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="border border-neutral-800 bg-neutral-950/40 rounded-lg p-4">
            <div className="w-6 h-6 rounded-md bg-neutral-800 text-neutral-300 flex items-center justify-center font-mono text-xs font-bold mb-2">
              01
            </div>
            <h4 className="font-semibold text-sm text-neutral-100">The Disintermediation Leak</h4>
            <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
              In Electrician, Plumber, and AC Repair, technicians actively hand out personal visiting cards offering a 20–30% discount. Customers bypass the app for minor repairs because the platform offers no post-service incentive to stay on-platform.
            </p>
          </div>

          <div className="border border-neutral-800 bg-neutral-950/40 rounded-lg p-4">
            <div className="w-6 h-6 rounded-md bg-neutral-800 text-neutral-300 flex items-center justify-center font-mono text-xs font-bold mb-2">
              02
            </div>
            <h4 className="font-semibold text-sm text-neutral-100">Spare Parts Billing Mistrust</h4>
            <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
              53% of AC repair churn originates from doorstep quote shock. After booking a ₹599 service, customers are confronted with ₹2,500+ unverified parts invoices, destroying brand trust and driving them back to authorized brand centers.
            </p>
          </div>

          <div className="border border-neutral-800 bg-neutral-950/40 rounded-lg p-4">
            <div className="w-6 h-6 rounded-md bg-neutral-800 text-neutral-300 flex items-center justify-center font-mono text-xs font-bold mb-2">
              03
            </div>
            <h4 className="font-semibold text-sm text-neutral-100">Lack of "Preferred Pro" Lock</h4>
            <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
              Personal grooming clients form high emotional trust with specific beauticians. When the dispatch algorithm randomizes subsequent appointments, customers either leave the app or secretly coordinate offline with the technician.
            </p>
          </div>

          <div className="border border-neutral-800 bg-neutral-950/40 rounded-lg p-4">
            <div className="w-6 h-6 rounded-md bg-neutral-800 text-neutral-300 flex items-center justify-center font-mono text-xs font-bold mb-2">
              04
            </div>
            <h4 className="font-semibold text-sm text-neutral-100">The Episodic Chore Syndrome</h4>
            <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
              Deep Cleaning is viewed as an annual Diwali or pre-move-in chore. Urban Company lacks quarterly micro-maintenance passes (such as Monsoon anti-mold or post-festival touchups) to maintain an active 90-day heartbeat.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-neutral-400">
            Remediation potential: Implementing all 6 customer-side product opportunities models a <strong className="text-white">+11.8% uplift</strong> in 90-day repeat frequency.
          </div>
          <button
            onClick={() => onNavigateTab('opportunities')}
            className="px-4 py-2 text-xs font-semibold bg-white text-neutral-950 rounded-lg hover:bg-neutral-100 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Inspect Product Architecture</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
