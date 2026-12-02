import React, { useState } from 'react';
import { cityMetrics, authenticCustomerReviews, CityMetric } from '../data/reviewsData';
import {
  MapPin,
  Clock,
  TrendingUp,
  AlertTriangle,
  Quote,
  ChevronRight,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { NavTab } from './TopBar';

interface CityMatrixProps {
  selectedCity: string;
  onSelectCity: (city: string) => void;
  onNavigateTab: (tab: NavTab) => void;
}

export const CityMatrix: React.FC<CityMatrixProps> = ({
  selectedCity,
  onSelectCity,
  onNavigateTab,
}) => {
  const [activeCityName, setActiveCityName] = useState<string>(
    selectedCity !== 'All' ? selectedCity : 'Bengaluru'
  );

  const activeCity = cityMetrics.find((c) => c.city === activeCityName) || cityMetrics[0];
  const cityReviews = authenticCustomerReviews.filter((r) => r.city === activeCityName);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Metropolitan Comparative Matrix</span>
              <span aria-hidden="true">·</span>
              <span>Regional Friction &amp; Demand Vectors</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950">
              City-Level Dynamics &amp; Regional Retention Variance
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-3xl">
              Climatic extremes, housing topography, and unorganized labor substitutes vary drastically across Indian metros—requiring localized retention strategies.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500">Inspecting:</span>
            <span className="text-xs font-semibold text-neutral-900 bg-neutral-100 px-3 py-1.5 rounded-lg border border-neutral-200">
              {activeCityName}
            </span>
          </div>
        </div>

        {/* City Selector Pills/Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
          {cityMetrics.map((city) => {
            const isSelected = activeCityName === city.city;
            return (
              <button
                key={city.city}
                onClick={() => {
                  setActiveCityName(city.city);
                  onSelectCity(city.city);
                }}
                className={`p-3.5 text-left rounded-lg transition-all border ${
                  isSelected
                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                    : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-800 border-neutral-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold truncate">{city.city}</span>
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-neutral-300' : 'text-neutral-400'}`} />
                </div>
                <div className="text-lg font-bold font-mono tabular-nums mt-1.5">
                  {city.repeat90DayRate}%
                </div>
                <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  {city.avgResponseTimeMin}m arrival · {city.averageRating}★
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Cross-City Benchmark Table */}
      <section className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-neutral-900">
              Metro Comparison: Retention, Latency &amp; Poaching Vulnerability
            </h3>
            <p className="text-xs text-neutral-500">
              Ranked by 90-day repeat booking likelihood.
            </p>
          </div>
          <span className="text-xs font-mono text-neutral-500 hidden sm:block">
            6 Tier-1 Metros Analyzed
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-semibold">
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4 text-right">90-Day Repeat Rate</th>
                <th className="py-3 px-4 text-right">Avg Rating</th>
                <th className="py-3 px-4 text-right">Avg Response Time</th>
                <th className="py-3 px-4 text-right">Disintermediation Risk</th>
                <th className="py-3 px-4">Primary Demand Trigger</th>
                <th className="py-3 px-4">Dominant Friction Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {cityMetrics.map((c) => {
                const isActive = activeCityName === c.city;
                return (
                  <tr
                    key={c.city}
                    onClick={() => {
                      setActiveCityName(c.city);
                      onSelectCity(c.city);
                    }}
                    className={`cursor-pointer hover:bg-neutral-50/80 transition-colors ${
                      isActive ? 'bg-neutral-50/90 font-medium' : ''
                    }`}
                  >
                    <td className="py-3 px-4 font-semibold text-neutral-900">
                      {c.city}
                      <span className="block text-[11px] font-normal text-neutral-500 font-mono">
                        {c.sampleSize.toLocaleString()} reviews
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      <span
                        className={`font-bold ${
                          c.repeat90DayRate >= 40
                            ? 'text-neutral-900'
                            : c.repeat90DayRate >= 35
                            ? 'text-neutral-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {c.repeat90DayRate}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-neutral-800">
                      {c.averageRating} ★
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-neutral-800">
                      {c.avgResponseTimeMin} mins
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      <span
                        className={`${
                          c.disintermediationRisk >= 35
                            ? 'text-rose-600 font-bold'
                            : 'text-neutral-700'
                        }`}
                      >
                        {c.disintermediationRisk}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-neutral-700 max-w-xs truncate">
                      {c.primaryTrigger}
                    </td>
                    <td className="py-3 px-4 text-neutral-600 max-w-xs truncate">
                      {c.dominantPainPoint}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Selected City Deep Dive */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>City In-Depth Profile</span>
              <span aria-hidden="true">·</span>
              <span>{activeCity.city}</span>
            </div>
            <h3 className="text-xl font-bold text-neutral-900">
              Consumer Psychology &amp; Ground Realities: {activeCity.city}
            </h3>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-neutral-500">90-Day Repeat:</span>
            <span className="font-bold text-neutral-900">{activeCity.repeat90DayRate}%</span>
          </div>
        </div>

        {/* 3 City Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs space-y-2">
            <div className="font-bold uppercase tracking-wider text-neutral-500">
              Macro Trigger Environment
            </div>
            <div className="font-semibold text-neutral-900">{activeCity.primaryTrigger}</div>
            <p className="text-neutral-600 leading-relaxed">
              {activeCity.localNuance}
            </p>
          </div>

          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs space-y-2">
            <div className="font-bold uppercase tracking-wider text-neutral-500">
              Primary Bottleneck &amp; Churn Risk
            </div>
            <div className="font-semibold text-rose-700">{activeCity.dominantPainPoint}</div>
            <p className="text-neutral-600 leading-relaxed">
              Disintermediation risk in {activeCity.city} is <strong className="font-mono text-neutral-900">{activeCity.disintermediationRisk}%</strong>. Technician supply shortages during seasonal peaks force customers to accept off-platform agreements.
            </p>
          </div>

          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs space-y-2">
            <div className="font-bold uppercase tracking-wider text-neutral-500">
              Recommended Metro Intervention
            </div>
            <div className="font-semibold text-neutral-900">Localized Retention Policy</div>
            <p className="text-neutral-600 leading-relaxed">
              {activeCity.city === 'Delhi NCR' && 'Lock down spare parts pricing catalog with doorstep QR barcode authentication to eliminate price gouging during 46°C heatwaves.'}
              {activeCity.city === 'Bengaluru' && 'Deploy gated society fast-track passes and 1-click Preferred Pro calendar booking for apartment tech communities.'}
              {activeCity.city === 'Mumbai' && 'Introduce pre-monsoon anti-mold seasonal maintenance passes and compact vacuum cleanup protocols for high-rises.'}
              {activeCity.city === 'Hyderabad' && 'Introduce multi-service Move-In Handyman bundles for IT corridor gated townships.'}
              {activeCity.city === 'Pune' && 'Offer loyalty cashbacks matching local handyman cash rates to counter offline network disintermediation.'}
              {activeCity.city === 'Chennai' && 'Offer coastal anti-corrosion coil protection and hard-water RO filter subscriptions.'}
            </p>
          </div>
        </div>

        {/* Verbatim Reviews from this City */}
        <div className="mt-6 pt-4 border-t border-neutral-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3 flex items-center gap-1.5">
            <Quote className="w-3.5 h-3.5 text-neutral-400" />
            <span>Customer Verbatim Voice in {activeCity.city}</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cityReviews.slice(0, 2).map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-lg bg-neutral-50/70 border border-neutral-200 text-xs space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] text-neutral-500">
                  <span className="font-medium text-neutral-800">{rev.category}</span>
                  <span className="font-mono">{rev.source} · {rev.date}</span>
                </div>
                <div className="font-semibold text-neutral-900">{rev.title}</div>
                <p className="text-neutral-600 italic leading-relaxed line-clamp-3">
                  "{rev.reviewText}"
                </p>
                <div className="pt-2 border-t border-neutral-200/60 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-500 font-mono">Rating: {rev.rating}★</span>
                  <span className="text-neutral-700 font-medium">
                    {rev.repeatWithin90Days ? 'Repeated within 90d' : 'Churned / Disintermediated'}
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
