import React, { useState } from 'react';
import {
  categoryMetrics,
  authenticCustomerReviews,
  CategoryMetric,
  CustomerReview
} from '../data/reviewsData';
import {
  ArrowUpDown,
  CheckCircle2,
  AlertCircle,
  TrendingDown,
  Quote,
  Shield,
  Layers,
  ChevronRight
} from 'lucide-react';
import { NavTab } from './TopBar';

interface CategoryComparisonProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onNavigateTab: (tab: NavTab) => void;
}

export const CategoryComparison: React.FC<CategoryComparisonProps> = ({
  selectedCategory,
  onSelectCategory,
  onNavigateTab,
}) => {
  const [sortField, setSortField] = useState<keyof CategoryMetric>('repeat90DayRate');
  const [sortAsc, setSortAsc] = useState(false);
  const [activeDrilldown, setActiveDrilldown] = useState<string>(
    selectedCategory !== 'All' ? selectedCategory : 'Salon for Women'
  );

  const sortedCategories = [...categoryMetrics].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortAsc ? valA - valB : valB - valA;
    }
    return 0;
  });

  const handleSort = (field: keyof CategoryMetric) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const selectedCategoryData = categoryMetrics.find(
    (c) => c.category === activeDrilldown
  ) || categoryMetrics[0];

  const categoryReviews = authenticCustomerReviews.filter(
    (r) => r.category === activeDrilldown
  );

  return (
    <div className="space-y-8">
      {/* Category Header */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Cross-Category Benchmark</span>
              <span aria-hidden="true">·</span>
              <span>7 Service Verticals Analyzed</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950">
              Service Category Comparative Intelligence
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl">
              Compare 90-day retention likelihood, doorstep ticket size, disintermediation risk, and root-cause churn vectors across home personal care and mechanical repairs.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500">Active View:</span>
            <span className="text-xs font-semibold text-neutral-900 bg-neutral-100 px-3 py-1.5 rounded-lg border border-neutral-200">
              {activeDrilldown}
            </span>
          </div>
        </div>

        {/* Category Cards Carousel / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mt-6">
          {categoryMetrics.map((cat) => {
            const isSelected = activeDrilldown === cat.category;
            return (
              <button
                key={cat.category}
                onClick={() => {
                  setActiveDrilldown(cat.category);
                  onSelectCategory(cat.category);
                }}
                className={`p-3 text-left rounded-lg transition-all border ${
                  isSelected
                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                    : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-800 border-neutral-200/80'
                }`}
              >
                <div className={`text-[11px] truncate font-medium ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  {cat.category}
                </div>
                <div className="text-lg font-bold font-mono tabular-nums mt-1">
                  {cat.repeat90DayRate}%
                </div>
                <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  ₹{cat.averageTicketINR} · {cat.averageRating}★
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Comparative High-Density Data Table */}
      <section className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-neutral-900">
              Category Performance &amp; Retention Scorecard
            </h3>
            <p className="text-xs text-neutral-500">
              Click column headers to sort metrics across categories.
            </p>
          </div>
          <span className="text-xs font-mono text-neutral-500">
            N = 14,280 Public Consumer Reviews
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-semibold">
                <th className="py-3 px-4">Service Category</th>
                <th
                  onClick={() => handleSort('repeat90DayRate')}
                  className="py-3 px-4 cursor-pointer hover:text-neutral-900 text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>90-Day Repeat</span>
                    <ArrowUpDown className="w-3 h-3 text-neutral-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('averageTicketINR')}
                  className="py-3 px-4 cursor-pointer hover:text-neutral-900 text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Avg Ticket (₹)</span>
                    <ArrowUpDown className="w-3 h-3 text-neutral-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('disintermediationRisk')}
                  className="py-3 px-4 cursor-pointer hover:text-neutral-900 text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Disintermediation Risk</span>
                    <ArrowUpDown className="w-3 h-3 text-neutral-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('averageRating')}
                  className="py-3 px-4 cursor-pointer hover:text-neutral-900 text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Rating</span>
                    <ArrowUpDown className="w-3 h-3 text-neutral-400" />
                  </div>
                </th>
                <th className="py-3 px-4">Dominant Churn Driver</th>
                <th className="py-3 px-4 text-center">Sentiment Balance</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {sortedCategories.map((cat) => {
                const isActive = activeDrilldown === cat.category;
                return (
                  <tr
                    key={cat.category}
                    className={`hover:bg-neutral-50/80 transition-colors ${
                      isActive ? 'bg-neutral-50/90 font-medium' : ''
                    }`}
                  >
                    <td className="py-3 px-4 font-semibold text-neutral-900">
                      {cat.category}
                      <span className="block text-[11px] font-normal text-neutral-500 font-mono">
                        {cat.sampleSize.toLocaleString()} reviews
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      <span
                        className={`font-bold ${
                          cat.repeat90DayRate >= 50
                            ? 'text-neutral-900'
                            : cat.repeat90DayRate >= 30
                            ? 'text-neutral-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {cat.repeat90DayRate}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-neutral-800">
                      ₹{cat.averageTicketINR.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      <span
                        className={`${
                          cat.disintermediationRisk >= 40
                            ? 'text-rose-600 font-bold'
                            : cat.disintermediationRisk >= 25
                            ? 'text-amber-600 font-medium'
                            : 'text-neutral-600'
                        }`}
                      >
                        {cat.disintermediationRisk}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-neutral-800">
                      {cat.averageRating} ★
                    </td>
                    <td className="py-3 px-4 text-neutral-600 max-w-xs truncate">
                      {cat.primaryChurnDriver}
                    </td>
                    <td className="py-3 px-4">
                      {/* Sentiment mini bar */}
                      <div className="flex h-2 w-28 rounded-full overflow-hidden mx-auto bg-neutral-200">
                        <div
                          className="bg-emerald-600 h-full"
                          style={{ width: `${cat.positivePct}%` }}
                          title={`Positive: ${cat.positivePct}%`}
                        />
                        <div
                          className="bg-amber-400 h-full"
                          style={{ width: `${cat.neutralPct}%` }}
                          title={`Neutral: ${cat.neutralPct}%`}
                        />
                        <div
                          className="bg-rose-500 h-full"
                          style={{ width: `${cat.negativePct}%` }}
                          title={`Negative: ${cat.negativePct}%`}
                        />
                      </div>
                      <div className="text-[10px] text-center text-neutral-500 mt-0.5 font-mono">
                        {cat.positivePct}% pos / {cat.negativePct}% neg
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          setActiveDrilldown(cat.category);
                          onSelectCategory(cat.category);
                        }}
                        className="text-neutral-900 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        <span>Drilldown</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Selected Category Deep Dive Section */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Deep Vertical Profile</span>
              <span aria-hidden="true">·</span>
              <span>{selectedCategoryData.category}</span>
            </div>
            <h3 className="text-xl font-bold text-neutral-900">
              Consumer Behaviour &amp; Retention Breakdown: {selectedCategoryData.category}
            </h3>
          </div>
          <button
            onClick={() => onNavigateTab('opportunities')}
            className="px-3.5 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors self-start sm:self-auto"
          >
            Explore Solution for this Vertical
          </button>
        </div>

        {/* 3-Column Diagnostic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Booking Triggers &amp; Expectations
            </h4>
            <div className="space-y-2 text-xs">
              <div className="font-semibold text-neutral-900">
                Primary Trigger: {selectedCategoryData.primaryTrigger}
              </div>
              <p className="text-neutral-600 leading-relaxed">
                Customers book this vertical when immediate physical friction arises or routine hygiene intervals are reached. Punctuality and equipment cleanliness are the immediate gates.
              </p>
            </div>
          </div>

          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Primary Churn Driver
            </h4>
            <div className="space-y-2 text-xs">
              <div className="font-semibold text-rose-700">
                {selectedCategoryData.primaryChurnDriver}
              </div>
              <p className="text-neutral-600 leading-relaxed">
                Disintermediation risk stands at{' '}
                <strong className="text-neutral-900 font-mono">{selectedCategoryData.disintermediationRisk}%</strong>. Technicians frequently leverage direct customer contact to offer cash discounts outside the app ecosystem.
              </p>
            </div>
          </div>

          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Unmet Need &amp; Product Fix
            </h4>
            <div className="space-y-2 text-xs">
              <div className="font-semibold text-neutral-900">
                90-Day Repeat Opportunity
              </div>
              <p className="text-neutral-600 leading-relaxed">
                {selectedCategoryData.unmetNeedSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Verbatim Review Citations from this category */}
        <div className="mt-6 pt-4 border-t border-neutral-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3 flex items-center gap-1.5">
            <Quote className="w-3.5 h-3.5 text-neutral-400" />
            <span>Verified Public Customer Voice &amp; Verbatim Citations</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryReviews.slice(0, 2).map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-lg bg-neutral-50/70 border border-neutral-200 text-xs space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] text-neutral-500">
                  <span className="font-medium text-neutral-800">{rev.source}</span>
                  <span className="font-mono">{rev.city} · {rev.date}</span>
                </div>
                <div className="font-semibold text-neutral-900">{rev.title}</div>
                <p className="text-neutral-600 italic leading-relaxed line-clamp-3">
                  "{rev.reviewText}"
                </p>
                <div className="pt-2 border-t border-neutral-200/60 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-500">
                    Rating: <strong className="text-neutral-900 font-mono">{rev.rating}★</strong> · Cohort: {rev.customerCohort}
                  </span>
                  <span className="text-neutral-700 font-medium">
                    {rev.repeatWithin90Days ? 'Repeated within 90d' : 'Churned / No Repeat'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
