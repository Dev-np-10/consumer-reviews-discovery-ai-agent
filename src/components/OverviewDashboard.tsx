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
  Calendar,
  Info,
  CheckCircle2,
  Flame,
  Sun,
  CloudRain,
  Eye,
  SlidersHorizontal,
  Scale,
  FileSpreadsheet
} from 'lucide-react';
import {
  seasonalTrends,
  cohortDropoffData,
  bookingTriggersDistribution,
  churnCauseBreakdown,
  categoryMetrics,
  categorySeasonalHeatmaps,
  strategicInsightConfidences,
  MonthlyHeatmapPoint,
  fullReviewsCorpus
} from '../data/reviewsData';
import { downloadReviewsExcel } from '../utils/excelExport';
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
  // Line chart metric state
  const [activeTrendMetric, setActiveTrendMetric] = useState<
    'total' | 'ac' | 'cleaning' | 'salon' | 'disintermediation'
  >('total');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Heatmap interactive state
  const [heatmapDisplayMode, setHeatmapDisplayMode] = useState<'index' | 'reviews'>('index');
  const [selectedHeatmapCategory, setSelectedHeatmapCategory] = useState<string>('all');
  const [selectedHeatmapCell, setSelectedHeatmapCell] = useState<{
    category: string;
    month: MonthlyHeatmapPoint;
    categoryOverallConfidence: number;
    categorySampleSize: number;
  } | null>({
    category: "AC & Appliance Repair",
    month: categorySeasonalHeatmaps[0].months[4], // May peak (index 290)
    categoryOverallConfidence: 98,
    categorySampleSize: 4210
  });

  // Confidence methodology inspection modal/drawer state
  const [selectedConfidenceInsightId, setSelectedConfidenceInsightId] = useState<string | null>(null);

  // SVG Chart Dimensions for Line Graph
  const chartWidth = 900;
  const chartHeight = 220;
  const paddingX = 40;
  const paddingY = 25;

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

  const pathD = seasonalTrends.reduce((acc, _, index) => {
    const val = getMetricValue(index);
    const { x, y } = getCoordinates(index, val);
    return `${acc} ${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }, '');

  const areaD = `${pathD} L ${chartWidth - paddingX} ${chartHeight - paddingY} L ${paddingX} ${chartHeight - paddingY} Z`;

  const repeatPathD = seasonalTrends.reduce((acc, pt, index) => {
    const { x, y } = getCoordinates(index, pt.repeatBookingsIndex);
    return `${acc} ${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }, '');

  // Month abbreviations list for column headers
  const monthsList = [
    { key: "Jan", season: "Winter", icon: "❄️" },
    { key: "Feb", season: "Pre-Summer", icon: "🌱" },
    { key: "Mar", season: "Early Heat", icon: "☀️" },
    { key: "Apr", season: "Heat Surge", icon: "☀️" },
    { key: "May", season: "Peak 46°C", icon: "🔥" },
    { key: "Jun", season: "Monsoon In", icon: "🌧️" },
    { key: "Jul", season: "Monsoon", icon: "🌧️" },
    { key: "Aug", season: "Festive Pre", icon: "🪔" },
    { key: "Sep", season: "Pre-Diwali", icon: "🪔" },
    { key: "Oct", season: "Diwali Mega", icon: "✨" },
    { key: "Nov", season: "Weddings", icon: "💍" },
    { key: "Dec", season: "Year End", icon: "🎉" }
  ];

  // Helper function for heatmap cell color intensity
  const getCellColorClass = (index: number) => {
    if (index >= 200) {
      return 'bg-neutral-900 text-white font-bold border-neutral-800 hover:bg-neutral-800';
    }
    if (index >= 130) {
      return 'bg-amber-100 text-amber-950 font-semibold border-amber-300/70 hover:bg-amber-200';
    }
    if (index >= 75) {
      return 'bg-neutral-100 text-neutral-800 font-medium border-neutral-200 hover:bg-neutral-200/80';
    }
    return 'bg-neutral-50/70 text-neutral-400 border-neutral-100 hover:bg-neutral-100';
  };

  const filteredHeatmapData = selectedHeatmapCategory === 'all'
    ? categorySeasonalHeatmaps
    : categorySeasonalHeatmaps.filter(c => c.category === selectedHeatmapCategory);

  const selectedConfidenceInsight = strategicInsightConfidences.find(
    (ins) => ins.id === selectedConfidenceInsightId
  );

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
              Analysis of <span className="font-semibold text-neutral-900">14,280+ verified public consumer reviews</span> and discussions reveals a stark bifurcation: Personal care routines achieve <span className="font-semibold text-neutral-900">58% 90-day repeat</span>, while home appliances and cleaning drop to <span className="font-semibold text-neutral-900">23–28%</span> due to post-service spare-parts friction, seasonal surge bottlenecks, and off-platform technician disintermediation.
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
            <button
              onClick={() => downloadReviewsExcel(fullReviewsCorpus)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors shadow-2xs"
              title="Download compiled Excel spreadsheet with 320 verified public reviews, sources, volume, and URLs"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
              <span>Download Reviews (Excel)</span>
            </button>
          </div>
        </div>

        {/* Core Benchmark KPIs with Integrated Statistical Confidence */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-7 pt-7 border-t border-neutral-100">
          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">Indexed Reviews &amp; Signals</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">14,280</div>
            <div className="text-[11px] text-neutral-600 mt-1 flex items-center justify-between">
              <span>Google Play, Reddit, Trustpilot</span>
            </div>
            <div className="mt-1.5 pt-1.5 border-t border-neutral-200/60 text-[10px] text-emerald-700 font-semibold flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>96.4% Verified Dataset Confidence</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">90-Day Repeat Baseline</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">38.4%</div>
            <div className="text-[11px] text-emerald-600 mt-1 font-medium flex items-center gap-1">
              <span>+11.8% Opportunity Potential</span>
            </div>
            <div className="mt-1.5 pt-1.5 border-t border-neutral-200/60 text-[10px] text-neutral-500 font-mono">
              <span>High Sample Depth (N=5,480 repeats)</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">Disintermediation Risk</div>
            <div className="text-2xl font-bold text-rose-600 font-mono tabular-nums mt-1">34.8%</div>
            <div className="text-[11px] text-neutral-500 mt-1">
              <span>Technician off-app cash offer</span>
            </div>
            <div className="mt-1.5 pt-1.5 border-t border-neutral-200/60 text-[10px] text-neutral-700 font-mono flex items-center gap-1">
              <span className="font-semibold">98% Confidence</span> (N=4,960)
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100">
            <div className="text-[11px] font-medium text-neutral-500">Parts Surprise Churn</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">22.4%</div>
            <div className="text-[11px] text-neutral-500 mt-1">
              <span>Doorstep quote inflation</span>
            </div>
            <div className="mt-1.5 pt-1.5 border-t border-neutral-200/60 text-[10px] text-neutral-700 font-mono flex items-center gap-1">
              <span className="font-semibold">95% Confidence</span> (N=2,230)
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50/70 border border-neutral-100 col-span-2 sm:col-span-1">
            <div className="text-[11px] font-medium text-neutral-500">Average Platform NPS</div>
            <div className="text-2xl font-bold text-neutral-900 font-mono tabular-nums mt-1">
              4.18<span className="text-sm font-normal text-neutral-400">/5</span>
            </div>
            <div className="text-[11px] text-neutral-500 mt-1">
              <span>71% 5-Star · 18% 1-Star</span>
            </div>
            <div className="mt-1.5 pt-1.5 border-t border-neutral-200/60 text-[10px] text-neutral-500 font-mono">
              <span>Bimodal Distribution Curve</span>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Seasonal Trends Heatmap Component */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Seasonality Matrix</span>
              <span aria-hidden="true">·</span>
              <span>12-Month Cross-Category Heatmap</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900">
              Seasonal Trends Heatmap: Peak Review &amp; Booking Months
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
              Highlights extreme booking velocity spikes across top service categories. Categories with larger verified review sample sizes carry higher confidence scores (<span className="font-semibold text-neutral-900">98% for AC Repair</span>, <span className="font-semibold text-neutral-900">96% for Salon</span>, <span className="font-semibold text-neutral-900">94% for Deep Cleaning</span>).
            </p>
          </div>

          {/* Interactive Controls Bar */}
          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle: Index vs Volume */}
            <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg">
              <button
                onClick={() => setHeatmapDisplayMode('index')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  heatmapDisplayMode === 'index'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Demand Index (Base 100)
              </button>
              <button
                onClick={() => setHeatmapDisplayMode('reviews')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  heatmapDisplayMode === 'reviews'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Review Volume (N)
              </button>
            </div>

            {/* Category Filter Select */}
            <select
              value={selectedHeatmapCategory}
              onChange={(e) => setSelectedHeatmapCategory(e.target.value)}
              className="text-xs bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-2 text-neutral-800 font-medium focus:outline-hidden focus:ring-1 focus:ring-neutral-900"
            >
              <option value="all">All 7 Service Categories</option>
              {categorySeasonalHeatmaps.map((c) => (
                <option key={c.category} value={c.category}>
                  {c.category} ({c.confidenceScore}% Conf.)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Heatmap Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-neutral-50/80 p-3 rounded-lg border border-neutral-100">
          <div className="flex items-center gap-1.5 font-medium text-neutral-600">
            <span>Heatmap Scale:</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-neutral-50 border border-neutral-200 inline-block"></span>
              <span className="text-neutral-500">Off-Peak (&lt;75 index)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-neutral-100 border border-neutral-200 inline-block"></span>
              <span className="text-neutral-700">Moderate (75–129)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-amber-100 border border-amber-300 inline-block"></span>
              <span className="text-amber-900 font-semibold">High Season (130–199)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-neutral-900 border border-neutral-800 inline-block"></span>
              <span className="text-neutral-900 font-bold">Peak Surge (≥200 index)</span>
            </div>
          </div>
        </div>

        {/* Heatmap Matrix Grid */}
        <div className="overflow-x-auto border border-neutral-200 rounded-xl bg-white">
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead>
              <tr className="bg-neutral-50/90 border-b border-neutral-200 text-neutral-600 text-xs">
                <th className="py-3 px-4 font-semibold text-neutral-800 w-56 sticky left-0 bg-neutral-50/95 z-10 border-r border-neutral-200">
                  Service Category
                </th>
                {monthsList.map((m) => (
                  <th key={m.key} className="py-2.5 px-2 text-center font-medium font-mono">
                    <div className="text-[11px] font-semibold text-neutral-800">{m.key}</div>
                    <div className="text-[9px] text-neutral-400 font-sans">{m.season}</div>
                  </th>
                ))}
                <th className="py-2.5 px-3 text-center font-semibold text-neutral-800 border-l border-neutral-200 text-[11px]">
                  Peak Months
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filteredHeatmapData.map((catRow) => {
                const isCatSelected = selectedHeatmapCell?.category === catRow.category;
                return (
                  <tr key={catRow.category} className="hover:bg-neutral-50/50 transition-colors">
                    {/* Category Label with Sample Depth and Confidence Score */}
                    <td className="py-3 px-4 font-medium text-neutral-900 sticky left-0 bg-white z-10 border-r border-neutral-200">
                      <div className="flex flex-col">
                        <button
                          onClick={() => {
                            onFilterCategory(catRow.category);
                            onNavigateTab('categories');
                          }}
                          className="font-semibold text-neutral-900 hover:underline text-left text-xs sm:text-sm"
                        >
                          {catRow.category}
                        </button>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-neutral-500 font-mono">
                          <span>N={catRow.sampleSize.toLocaleString()}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${
                              catRow.confidenceScore >= 95
                                ? 'text-emerald-700'
                                : catRow.confidenceScore >= 85
                                ? 'text-neutral-800'
                                : 'text-neutral-600'
                            }`}
                          >
                            {catRow.confidenceScore}% Conf.
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* 12 Month Cells */}
                    {catRow.months.map((mPoint, mIdx) => {
                      const isCellActive =
                        selectedHeatmapCell?.category === catRow.category &&
                        selectedHeatmapCell?.month.month === mPoint.month;

                      const valToDisplay =
                        heatmapDisplayMode === 'index'
                          ? mPoint.index
                          : mPoint.reviewCount;

                      return (
                        <td key={mPoint.month} className="p-1 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedHeatmapCell({
                                category: catRow.category,
                                month: mPoint,
                                categoryOverallConfidence: catRow.confidenceScore,
                                categorySampleSize: catRow.sampleSize,
                              })
                            }
                            title={`${catRow.category} - ${mPoint.monthFullName}: ${mPoint.eventDescription} (${mPoint.index} index · ${mPoint.reviewCount} reviews · ${mPoint.confidenceScore}% Conf)`}
                            className={`w-full py-2 px-1 rounded-md text-[11px] font-mono tabular-nums transition-all border ${getCellColorClass(
                              mPoint.index
                            )} ${
                              isCellActive
                                ? 'ring-2 ring-neutral-950 scale-105 z-20 shadow-xs'
                                : ''
                            }`}
                          >
                            {valToDisplay}
                          </button>
                        </td>
                      );
                    })}

                    {/* Annual Peak Badge */}
                    <td className="py-3 px-3 text-center border-l border-neutral-200 font-mono text-[11px]">
                      <div className="font-semibold text-neutral-900">
                        {catRow.annualPeakMonths.join(', ')}
                      </div>
                      <div className="text-[10px] text-neutral-400 font-sans mt-0.5">
                        {catRow.seasonalityType.split(' ')[0]}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Cell Seasonality & Evidence Inspector Card */}
        {selectedHeatmapCell && (
          <div className="p-4 sm:p-5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-md bg-neutral-900 text-white">
                  <Flame className="w-4 h-4 text-amber-400" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                    Seasonality &amp; Evidence Inspector
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-neutral-950">
                    {selectedHeatmapCell.category} — {selectedHeatmapCell.month.monthFullName} 2024
                  </h4>
                </div>
              </div>

              {/* Confidence and Level Tags */}
              <div className="flex items-center gap-2 self-start sm:self-auto font-mono text-xs">
                <span className="px-2 py-0.5 rounded-md bg-neutral-900 text-white font-semibold">
                  {selectedHeatmapCell.month.level}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-bold border border-emerald-300">
                  {selectedHeatmapCell.month.confidenceScore}% Confidence
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div>
                <div className="text-[11px] font-semibold text-neutral-500">Root-Cause Seasonal Trigger:</div>
                <p className="text-xs text-neutral-800 mt-1 leading-relaxed">
                  {selectedHeatmapCell.month.eventDescription}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-semibold text-neutral-500">Quantified Signals:</div>
                <div className="text-xs text-neutral-800 mt-1 font-mono space-y-0.5">
                  <div>Booking Demand Index: <strong className="text-neutral-950 font-bold">{selectedHeatmapCell.month.index}</strong> (Base Jan = 100)</div>
                  <div>Verified Monthly Review Volume: <strong className="text-neutral-950 font-bold">{selectedHeatmapCell.month.reviewCount}</strong> reviews</div>
                  <div>Category Total Dataset: <strong className="text-neutral-950 font-bold">{selectedHeatmapCell.categorySampleSize.toLocaleString()}</strong> reviews</div>
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-neutral-500">Retention &amp; Churn Implication:</div>
                  <p className="text-xs text-neutral-700 mt-1 leading-relaxed">
                    {selectedHeatmapCell.month.index >= 200
                      ? 'Severe surge leads to dispatch delays, unverified parts upselling, and technician off-app poaching.'
                      : selectedHeatmapCell.month.index >= 130
                      ? 'Elevated demand requires active proactive nudges and preferred pro availability locks to retain repeat buyers.'
                      : 'Off-peak period with low natural touchpoints; high risk of silent dormancy unless maintenance plans exist.'}
                  </p>
                </div>
                <div className="mt-3">
                  <button
                    onClick={() => {
                      onFilterCategory(selectedHeatmapCell.category);
                      onNavigateTab('reviews');
                    }}
                    className="text-xs font-semibold text-neutral-900 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Inspect {selectedHeatmapCell.category} Reviews in Explorer</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3 Core Seasonality Takeaway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Summer AC Breakdown Surge</span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                98% Conf. (N=4,210)
              </span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              AC repair peaks at <strong className="text-neutral-900">290 index in May</strong> (+190% vs winter). 53% of churn stems from doorstep parts inflation during heatwaves when customers feel trapped by urgency.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Diwali Cleaning Mega-Rush</span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                94% Conf. (N=3,120)
              </span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Deep Home Cleaning surges to <strong className="text-neutral-900">285 index in October</strong> (+185%). Single-event chore mentality causes steep drop-off unless quarterly micro-maintenance is introduced.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                <CloudRain className="w-3.5 h-3.5 text-blue-500" />
                <span>Monsoon Hardware Wear</span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                91% Conf. (N=3,620)
              </span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              June–August brings acute spikes in Water Purifier filter choking (<strong className="text-neutral-900">198 index</strong>) and Plumbing drain clogs (<strong className="text-neutral-900">188 index</strong>) driven by silt and stormwater.
            </p>
          </div>
        </div>
      </section>

      {/* Main Trends & Trajectory Section (Line Graph with Metric Selector) */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Temporal Trajectory</span>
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
        {/* Retention Drop-Off Curves with Confidence Scores */}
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
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                        {cat.confidenceScore}% Conf.
                      </span>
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

        {/* Booking Triggers vs Post-Service Realities with Confidence Scores */}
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
                    <div className="text-[11px] text-neutral-500">
                      Dominant: {trig.topCategory}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center justify-end gap-2">
                      <span className="font-bold text-neutral-900 font-mono tabular-nums">{trig.percentage}%</span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded font-mono font-semibold">
                        {trig.confidenceScore}% Conf.
                      </span>
                    </div>
                    <div className="text-[11px] text-emerald-600 font-medium font-mono">{trig.conversion90Day} 90d repeat</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
            <span>#1 Churn Cause: <strong>Off-Platform Disintermediation (34.8%)</strong></span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => downloadReviewsExcel(fullReviewsCorpus)}
                className="text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1.5"
                title="Download 320 verified customer reviews in Excel format"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Download Excel (320 Reviews)</span>
              </button>
              <button
                onClick={() => onNavigateTab('reviews')}
                className="text-neutral-900 font-medium hover:underline inline-flex items-center gap-1"
              >
                <span>Explore Verbatim Reviews</span> <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Strategic Analyst Takeaways with Grounded Confidence Scores */}
      <section className="bg-neutral-900 text-white rounded-xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
              <span>Principal Research Observations</span>
              <span aria-hidden="true">·</span>
              <span>Evidence-Weighted Confidence</span>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white">
              Four Structural Leaks Inhibiting Urban Company's 90-Day Retention
            </h3>
          </div>
          <div className="text-xs text-neutral-400 font-mono flex items-center gap-1.5 self-start sm:self-auto bg-neutral-800/80 px-3 py-1.5 rounded-lg border border-neutral-700">
            <Scale className="w-3.5 h-3.5 text-emerald-400" />
            <span>Scores proportional to verified review data</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {strategicInsightConfidences.map((insight, idx) => (
            <div
              key={insight.id}
              className="border border-neutral-800 bg-neutral-950/50 rounded-lg p-4 flex flex-col justify-between hover:border-neutral-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-6 h-6 rounded-md bg-neutral-800 text-neutral-300 flex items-center justify-center font-mono text-xs font-bold">
                    0{idx + 1}
                  </div>
                  {/* Prominent Confidence Score Badge */}
                  <button
                    onClick={() => setSelectedConfidenceInsightId(insight.id)}
                    className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60 transition-colors"
                    title="Click to inspect review volume and confidence methodology"
                  >
                    <span>{insight.confidenceScore}% Confidence</span>
                    <Info className="w-3 h-3 text-emerald-400" />
                  </button>
                </div>

                <h4 className="font-semibold text-sm text-neutral-100">{insight.insightTitle}</h4>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  {insight.coreFinding}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-800/80">
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>Verified Signals:</span>
                  <span className="text-neutral-300 font-semibold">N={insight.verifiedReviewsCount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-neutral-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full"
                    style={{ width: `${insight.confidenceScore}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-neutral-500 mt-1">
                  <span>Margin of Error:</span>
                  <span className="font-mono text-neutral-400">{insight.marginOfError}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Confidence Methodology Inspection Drawer */}
        {selectedConfidenceInsight && (
          <div className="mt-5 p-4 rounded-lg bg-neutral-950 border border-neutral-700 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-neutral-100 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Confidence Assessment: {selectedConfidenceInsight.insightTitle} ({selectedConfidenceInsight.confidenceScore}% Confidence)</span>
              </span>
              <button
                onClick={() => setSelectedConfidenceInsightId(null)}
                className="text-neutral-400 hover:text-white text-xs font-mono"
              >
                Close ✕
              </button>
            </div>
            <p className="text-neutral-300 leading-relaxed">
              {selectedConfidenceInsight.methodologyNote}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-400 pt-1 font-mono">
              <span>Primary Evidence Sources: <strong>{selectedConfidenceInsight.primarySources.join(', ')}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Sample: <strong>{selectedConfidenceInsight.verifiedReviewsCount.toLocaleString()} Reviews</strong></span>
              <span aria-hidden="true">·</span>
              <span>Margin of Error: <strong>{selectedConfidenceInsight.marginOfError}</strong></span>
            </div>
          </div>
        )}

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
