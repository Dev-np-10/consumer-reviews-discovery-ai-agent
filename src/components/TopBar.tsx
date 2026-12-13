import React from 'react';
import { Download, Sparkles, Filter, FileSpreadsheet, CalendarClock, Info } from 'lucide-react';

export type NavTab = 
  | 'overview'
  | 'categories'
  | 'cities'
  | 'retention'
  | 'user-segments'
  | 'reviews'
  | 'ai-agent'
  | 'opportunities'
  | 'scheduler'
  | 'about'
  | 'executive-report';

interface TopBarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onExportReport: () => void;
  onDownloadExcel: () => void;
  selectedCity: string;
  onCityChange: (city: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onTabChange,
  onExportReport,
  onDownloadExcel,
  selectedCity,
  onCityChange,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-6 py-3.5 no-print">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand title, one line */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-bold text-sm tracking-wider">
            UC
          </div>
          <div>
            <h1 className="text-base font-bold text-neutral-950 tracking-tight whitespace-nowrap">
              Urban Company Discovery Agent
            </h1>
            <p className="text-[11px] text-neutral-500 whitespace-nowrap hidden sm:block">
              Consumer Behaviour &amp; 90-Day Retention Intelligence
            </p>
          </div>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0 bg-neutral-100 p-1 rounded-lg">
          <button
            onClick={() => onTabChange('overview')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Overview &amp; Trends
          </button>
          <button
            onClick={() => onTabChange('categories')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'categories'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Categories
          </button>
          <button
            onClick={() => onTabChange('cities')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'cities'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            City Matrix
          </button>
          <button
            onClick={() => onTabChange('retention')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'retention'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Retention &amp; Churn
          </button>
          <button
            onClick={() => onTabChange('user-segments')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'user-segments'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            User Segments &amp; Bias
          </button>
          <button
            onClick={() => onTabChange('reviews')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'reviews'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Reviews Explorer
          </button>
          <button
            onClick={() => onTabChange('ai-agent')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'ai-agent'
                ? 'bg-neutral-900 text-white shadow-xs font-semibold'
                : 'text-neutral-700 hover:text-neutral-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            AI Analyst
          </button>
          <button
            onClick={() => onTabChange('opportunities')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'opportunities'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Product Roadmap
          </button>
          <button
            onClick={() => onTabChange('scheduler')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'scheduler'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <CalendarClock className="w-3.5 h-3.5" />
            Scheduler
          </button>
          <button
            onClick={() => onTabChange('about')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'about'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            About
          </button>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onDownloadExcel}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/90 rounded-lg transition-colors whitespace-nowrap shadow-xs cursor-pointer"
            title="Download full 320+ verified consumer reviews with sources, volumes and benchmarks as an Excel sheet (.xlsx)"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            <span>Download Excel</span>
          </button>

          <button
            onClick={onExportReport}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 transition-colors whitespace-nowrap shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF Report</span>
          </button>
        </div>
      </div>

      {/* Secondary filter & mobile nav strip */}
      <div className="max-w-7xl mx-auto mt-2.5 pt-2 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Mobile Tab Selector */}
        <div className="flex lg:hidden overflow-x-auto gap-1 pb-1 w-full sm:w-auto">
          {(
            [
              ['overview', 'Overview'],
              ['categories', 'Categories'],
              ['cities', 'Cities'],
              ['retention', 'Retention'],
              ['user-segments', 'Segments & Bias'],
              ['reviews', 'Reviews'],
              ['ai-agent', 'AI Analyst'],
              ['opportunities', 'Roadmap'],
              ['scheduler', 'Scheduler'],
              ['about', 'About'],
              ['executive-report', 'Full Report'],
            ] as [NavTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => onTabChange(key)}
              className={`px-2.5 py-1 text-xs rounded-md whitespace-nowrap ${
                activeTab === key ? 'bg-neutral-900 text-white font-medium' : 'bg-neutral-100 text-neutral-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Global Context Filters */}
        <div className="flex items-center gap-3 text-neutral-600 w-full sm:w-auto justify-end">
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 font-medium">
            <Filter className="w-3 h-3 text-neutral-400" />
            <span>Scope:</span>
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="text-xs bg-neutral-50 border border-neutral-200 rounded-md px-2 py-1 text-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-400"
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
            className="text-xs bg-neutral-50 border border-neutral-200 rounded-md px-2 py-1 text-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-400"
          >
            <option value="All">All Metros</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Delhi NCR">Delhi NCR</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Pune">Pune</option>
            <option value="Chennai">Chennai</option>
          </select>

          <button
            onClick={() => onTabChange('executive-report')}
            className={`text-xs px-2.5 py-1 rounded-md transition-colors hidden md:block ${
              activeTab === 'executive-report'
                ? 'bg-neutral-200 text-neutral-900 font-medium'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
            }`}
          >
            Report View
          </button>
        </div>
      </div>
    </header>
  );
};
