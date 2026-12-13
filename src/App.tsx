import React, { useState } from 'react';
import { TopBar, NavTab } from './components/TopBar';
import { OverviewDashboard } from './components/OverviewDashboard';
import { CategoryComparison } from './components/CategoryComparison';
import { CityMatrix } from './components/CityMatrix';
import { RetentionChurnAnalysis } from './components/RetentionChurnAnalysis';
import { ReviewsExplorer } from './components/ReviewsExplorer';
import { AiDiscoveryAgent } from './components/AiDiscoveryAgent';
import { ProductOpportunities } from './components/ProductOpportunities';
import { ResearchScheduler } from './components/ResearchScheduler';
import { AboutSection } from './components/AboutSection';
import { ExecutivePdfReport } from './components/ExecutivePdfReport';
import { UserSegments } from './components/UserSegments';
import { downloadReviewsExcel } from './utils/excelExport';
import { fullReviewsCorpus } from './data/fullReviewsCorpus';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [aiInitialQuery, setAiInitialQuery] = useState<string>('');

  const handleAskAiWithQuote = (quote: string, category: string, city: string) => {
    setSelectedCategory(category);
    setSelectedCity(city);
    setAiInitialQuery(
      `Analyze this verified consumer quote from ${city} (${category}): "${quote}". What root expectation gap is exposed, and what customer-side product mechanic will prevent churn?`
    );
    setActiveTab('ai-agent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAiWithPrompt = (promptText: string) => {
    setAiInitialQuery(promptText);
    setActiveTab('ai-agent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadExcel = () => {
    downloadReviewsExcel(fullReviewsCorpus, {
      filename: 'Urban_Company_Verified_Consumer_Reviews_Corpus_300Plus.xlsx',
      sheetTitle: 'Verified Consumer Reviews (320)',
    });
  };

  return (
    <div className="min-h-screen bg-neutral-100/70 text-neutral-900 flex flex-col font-sans">
      {/* Top Bar adhering to Top Bar Contract */}
      <TopBar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onExportReport={() => {
          setActiveTab('executive-report');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onDownloadExcel={handleDownloadExcel}
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Main Viewport Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'overview' && (
          <OverviewDashboard
            onNavigateTab={setActiveTab}
            onFilterCategory={(cat) => {
              setSelectedCategory(cat);
              setActiveTab('categories');
            }}
            onFilterCity={(city) => {
              setSelectedCity(city);
              setActiveTab('cities');
            }}
          />
        )}

        {activeTab === 'categories' && (
          <CategoryComparison
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'cities' && (
          <CityMatrix
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'retention' && (
          <RetentionChurnAnalysis onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'user-segments' && (
          <UserSegments
            onNavigateTab={setActiveTab}
            onAskAiWithPrompt={handleAskAiWithPrompt}
            onInspectReviewsInExplorer={(cat) => {
              setSelectedCategory(cat);
              setActiveTab('reviews');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'reviews' && (
          <ReviewsExplorer
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            onAskAiWithQuote={handleAskAiWithQuote}
          />
        )}

        {activeTab === 'ai-agent' && (
          <AiDiscoveryAgent
            selectedCategory={selectedCategory}
            selectedCity={selectedCity}
            initialQuery={aiInitialQuery}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'opportunities' && (
          <ProductOpportunities onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'scheduler' && <ResearchScheduler />}

        {activeTab === 'about' && <AboutSection />}

        {activeTab === 'executive-report' && (
          <ExecutivePdfReport onBackToDashboard={() => setActiveTab('overview')} />
        )}
      </main>

      {/* Minimal clean footer */}
      <footer className="mt-auto border-t border-neutral-200 bg-white py-6 px-6 text-xs text-neutral-500 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-neutral-800">Urban Company Discovery Agent</span>
            <span aria-hidden="true">·</span>
            <span>Consumer Behaviour &amp; 90-Day Retention Research Division</span>
          </div>
          <div className="flex items-center gap-4 text-neutral-400">
            <span>Public Review Analysis</span>
            <span>·</span>
            <span>Strict Privacy Compliant</span>
            <span>·</span>
            <span className="font-mono">14,280 Signals</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
