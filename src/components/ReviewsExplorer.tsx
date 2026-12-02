import React, { useState, useMemo } from 'react';
import { authenticCustomerReviews, CustomerReview } from '../data/reviewsData';
import {
  Search,
  Filter,
  ExternalLink,
  Quote,
  Star,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { NavTab } from './TopBar';

interface ReviewsExplorerProps {
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedCity: string;
  onCityChange: (city: string) => void;
  onAskAiWithQuote: (quote: string, category: string, city: string) => void;
}

export const ReviewsExplorer: React.FC<ReviewsExplorerProps> = ({
  selectedCategory,
  onCategoryChange,
  selectedCity,
  onCityChange,
  onAskAiWithQuote,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<string>('All');
  const [cohortFilter, setCohortFilter] = useState<string>('All');
  const [sentimentFilter, setSentimentFilter] = useState<string>('All');

  const filteredReviews = useMemo(() => {
    return authenticCustomerReviews.filter((r) => {
      // Category filter
      if (selectedCategory !== 'All' && r.category !== selectedCategory) {
        return false;
      }
      // City filter
      if (selectedCity !== 'All' && r.city !== selectedCity) {
        return false;
      }
      // Rating filter
      if (ratingFilter !== 'All') {
        const ratingNum = parseInt(ratingFilter, 10);
        if (ratingFilter === '1-2' && !(r.rating <= 2)) return false;
        if (ratingFilter === '4-5' && !(r.rating >= 4)) return false;
        if (ratingNum && r.rating !== ratingNum) return false;
      }
      // Cohort filter
      if (cohortFilter !== 'All' && r.customerCohort !== cohortFilter) {
        return false;
      }
      // Sentiment filter
      if (sentimentFilter !== 'All' && r.sentiment !== sentimentFilter) {
        return false;
      }
      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const inTitle = r.title.toLowerCase().includes(query);
        const inText = r.reviewText.toLowerCase().includes(query);
        const inNeed = r.unmetNeed.toLowerCase().includes(query);
        const inExpect = r.postServiceExpectation.toLowerCase().includes(query);
        const inAlt = r.alternativeConsidered.toLowerCase().includes(query);
        return inTitle || inText || inNeed || inExpect || inAlt;
      }
      return true;
    });
  }, [selectedCategory, selectedCity, ratingFilter, cohortFilter, sentimentFilter, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <section className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
              <span>Authentic Qualitative Corpus</span>
              <span aria-hidden="true">·</span>
              <span>Permitted Public Reviews Only</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-950">
              Customer Voice &amp; Verbatim Reviews Explorer
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
              Filter through real customer discussions from Trustpilot, Reddit (r/bangalore, r/delhi, r/mumbai), Google Play, and Consumer Forums.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="text-xs text-neutral-500">Showing:</span>
            <span className="text-xs font-mono font-bold text-neutral-900 bg-neutral-100 px-2.5 py-1 rounded-md border border-neutral-200">
              {filteredReviews.length} of {authenticCustomerReviews.length} records
            </span>
          </div>
        </div>

        {/* Search Bar & Multi-Select Filters */}
        <div className="pt-2 flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search keyword (e.g., 'gas leak', 'spare parts', 'bhaiya', 'Sunita', 'waxing', 'cleanup')..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Filter Selects */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="text-xs bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-2 text-neutral-800 focus:outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Salon for Women">Salon for Women</option>
              <option value="Men's Grooming">Men's Grooming</option>
              <option value="AC & Appliance Repair">AC &amp; Appliance Repair</option>
              <option value="Deep Home Cleaning">Deep Home Cleaning</option>
              <option value="Electrician & Plumber">Electrician &amp; Plumber</option>
              <option value="Water Purifier (RO)">Water Purifier (RO)</option>
              <option value="Painting & Waterproofing">Painting &amp; Waterproofing</option>
            </select>

            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="text-xs bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-2 text-neutral-800 focus:outline-none"
            >
              <option value="All">All Metros</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
            </select>

            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="text-xs bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-2 text-neutral-800 focus:outline-none"
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars Only</option>
              <option value="4-5">4 &amp; 5 Stars</option>
              <option value="3">3 Stars</option>
              <option value="1-2">1 &amp; 2 Stars (Dissatisfied)</option>
            </select>

            <select
              value={cohortFilter}
              onChange={(e) => setCohortFilter(e.target.value)}
              className="text-xs bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-2 text-neutral-800 focus:outline-none"
            >
              <option value="All">All Cohorts</option>
              <option value="Repeat (90d)">Repeat (90d)</option>
              <option value="UC Plus Member">UC Plus Member</option>
              <option value="1st Time User">1st Time User</option>
              <option value="Churned (Dissatisfied)">Churned (Dissatisfied)</option>
              <option value="Churned (Off-Platform Disintermediated)">Churned (Disintermediated)</option>
            </select>

            {(searchTerm || selectedCategory !== 'All' || selectedCity !== 'All' || ratingFilter !== 'All' || cohortFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  onCategoryChange('All');
                  onCityChange('All');
                  setRatingFilter('All');
                  setCohortFilter('All');
                  setSentimentFilter('All');
                }}
                className="text-xs px-2.5 py-2 text-neutral-600 hover:text-neutral-900 underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredReviews.length === 0 ? (
          <div className="col-span-2 p-12 text-center bg-white border border-neutral-200 rounded-xl">
            <Quote className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-neutral-900">No matching consumer reviews found</h3>
            <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
              Try adjusting your search keywords or resetting category and city filters to explore the full public dataset.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                onCategoryChange('All');
                onCityChange('All');
                setRatingFilter('All');
                setCohortFilter('All');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredReviews.map((rev) => {
            return (
              <div
                key={rev.id}
                className="bg-white border border-neutral-200 rounded-xl p-5 shadow-xs space-y-3 flex flex-col justify-between hover:border-neutral-300 transition-colors"
              >
                <div>
                  {/* Top Meta Line: Source, Platform, City, Date */}
                  <div className="flex items-center justify-between text-xs text-neutral-500 pb-2 border-b border-neutral-100">
                    <div className="flex items-center gap-1.5 font-medium text-neutral-800">
                      <span>{rev.source}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-neutral-500">{rev.city}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-neutral-400">{rev.date}</span>
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-neutral-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Badges / Category and Cohort */}
                  <div className="flex flex-wrap items-center gap-2 text-xs mt-2.5">
                    <span className="font-semibold text-neutral-900">{rev.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-neutral-600 font-medium">{rev.customerCohort}</span>
                    {rev.disintermediationAttempted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-rose-700 font-medium">Off-App Offer</span>
                      </>
                    )}
                  </div>

                  {/* Review Title & Verbatim Body */}
                  <h3 className="text-sm font-bold text-neutral-900 mt-2">
                    {rev.title}
                  </h3>
                  <p className="text-xs text-neutral-700 mt-1.5 leading-relaxed italic bg-neutral-50/70 p-3 rounded-lg border border-neutral-100">
                    "{rev.reviewText}"
                  </p>

                  {/* Expectations vs Reality strip */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-neutral-100">
                    <div>
                      <span className="text-neutral-400 font-medium block">Booking Trigger:</span>
                      <span className="text-neutral-800">{rev.bookingTrigger}</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 font-medium block">Alternative Considered:</span>
                      <span className="text-neutral-800">{rev.alternativeConsidered}</span>
                    </div>
                  </div>

                  {/* Unmet Need Box */}
                  <div className="mt-2.5 p-2 bg-neutral-50 rounded border border-neutral-200/80 text-[11px] text-neutral-700">
                    <strong className="text-neutral-900">Analyst Identified Unmet Need:</strong> {rev.unmetNeed}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className={rev.repeatWithin90Days ? 'text-emerald-700 font-medium' : 'text-neutral-500'}>
                      {rev.repeatWithin90Days ? '✓ Repeated in 90d' : '✗ Did Not Repeat'}
                    </span>
                  </div>

                  <button
                    onClick={() => onAskAiWithQuote(rev.reviewText, rev.category, rev.city)}
                    className="text-neutral-900 font-medium hover:underline inline-flex items-center gap-1 text-[11px]"
                  >
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>Analyze in AI Agent</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
