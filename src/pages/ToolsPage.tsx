import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, ChevronDown, RotateCcw } from 'lucide-react';
import { getTools, getCategories, getSiteConfig } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { ToolGrid } from '@/components/tools/ToolGrid';
import { ToolFilters } from '@/components/tools/ToolFilters';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { EmptyState } from '@/components/common/EmptyState';
import { AdSlot } from '@/components/ads/AdSlot';

export const ToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const site = getSiteConfig();
  const categories = getCategories();

  const categoryParam = searchParams.get('category') || 'all';
  const pricingParam =
    (searchParams.get('pricing') as 'free' | 'freemium' | 'paid' | 'all') || 'all';
  const queryParam = searchParams.get('search') || '';
  const sortParam =
    (searchParams.get('sort') as 'newest' | 'alphabetical' | 'featured') || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedPricing, setSelectedPricing] = useState(pricingParam);
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [sortBy, setSortBy] = useState(sortParam);

  const toolsAdSlot = import.meta.env.VITE_ADSENSE_SLOT_TOOLS;

  // Sync state to URL search parameters
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (selectedPricing !== 'all') params.set('pricing', selectedPricing);
    if (searchQuery.trim() !== '') params.set('search', searchQuery.trim());
    if (sortBy !== 'featured') params.set('sort', sortBy);
    setSearchParams(params, { replace: true });
  }, [selectedCategory, selectedPricing, searchQuery, sortBy, setSearchParams]);

  const allTools = useMemo(() => getTools(), []);
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of allTools) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [allTools]);

  const tools = getTools({
    category: selectedCategory,
    pricing: selectedPricing,
    search: searchQuery,
    sort: sortBy,
  });

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedPricing !== 'all' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedPricing('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  useEffect(() => {
    updatePageSeo({
      title: 'AI Tools Directory | Best Verified AI Tools (2026)',
      description:
        'Search and filter curated artificial intelligence tools for writing, coding, image generation, video, productivity, and automation.',
      canonical: '/tools',
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'AI Tools', url: '/tools' },
      ]),
    });
  }, [site]);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'AI Tools', href: '/tools' }]} />

      {/* Top White Bento Banner */}
      <section
        data-ui="tools-directory-header"
        className="bg-white dark:bg-[#111318] rounded-[28px] border border-transparent dark:border-[#252832] p-7 sm:p-10 lg:p-11 flex flex-wrap items-end justify-between gap-6 mb-4"
      >
        <div className="flex-1 min-w-[260px]">
          <h1 className="text-4xl sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.05] text-[#111318] dark:text-[#F4F5F8] mb-2.5">
            AI Tools <span className="text-[#8A8E98]">directory</span>
          </h1>
          <p className="text-sm sm:text-[15.5px] text-[#62666F] dark:text-[#A3A6AF] max-w-2xl leading-relaxed">
            Discover verified artificial intelligence tools, developer CLI agents, and productivity workflows demonstrated across @thefutureguyy.ai video reels.
          </p>
        </div>

        {/* Pill Search Box */}
        <div className="w-full lg:w-[460px] xl:w-[500px] flex-shrink-0">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2.5 h-[56px] pl-5 pr-2 bg-[#F4F5F8] dark:bg-[#181B22] rounded-full"
          >
            <Search
              className="w-4 h-4 text-[#62666F] dark:text-[#A3A6AF] flex-shrink-0"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AI tools by name, features, or workflows..."
              aria-label="Search AI tools"
              className="flex-1 min-w-0 bg-transparent text-sm text-[#111318] dark:text-[#F4F5F8] placeholder-[#8A8E98] dark:placeholder-[#7C808A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1.5 rounded-full text-[#62666F] hover:text-[#111318] dark:text-[#A3A6AF] dark:hover:text-[#F4F5F8] transition-colors"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="submit"
              className="h-[42px] px-5 rounded-full bg-[#111318] text-white dark:bg-[#2B59FF] text-sm font-semibold hover:opacity-90 transition-opacity flex-shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Two-Column Directory Body */}
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* Left Sidebar */}
        <ToolFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedPricing={selectedPricing}
          onSelectPricing={setSelectedPricing}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={tools.length}
          allToolsCount={allTools.length}
          categoryCounts={categoryCounts}
          instagramUrl={site.instagramUrl}
        />

        {/* Right Main Grid */}
        <div className="flex-1 min-w-0 w-full">
          {/* Top Status & Sort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1.5 mb-3">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#62666F] dark:text-[#A3A6AF]">
              <span>
                Showing{' '}
                <strong className="font-semibold text-[#111318] dark:text-[#F4F5F8] tabular-nums">
                  {tools.length}
                </strong>{' '}
                verified AI tools
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            <div className="relative">
              <label htmlFor="tools-sort-select" className="sr-only">
                Sort tools
              </label>
              <select
                id="tools-sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'newest' | 'alphabetical' | 'featured'
                  )
                }
                aria-label="Sort tools"
                className="appearance-none bg-white dark:bg-[#111318] rounded-full border border-[#E2E4EA] dark:border-[#252832] pl-4 pr-9 h-9 text-sm font-medium text-[#111318] dark:text-[#F4F5F8] cursor-pointer hover:bg-[#F4F5F8] dark:hover:bg-[#181B22] transition-colors focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest Added</option>
                <option value="alphabetical">Alphabetical</option>
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#62666F] dark:text-[#A3A6AF] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Tools Content Grid or Empty State */}
          {tools.length > 0 ? (
            <ToolGrid
              tools={tools}
              adSlotId={toolsAdSlot}
              showAdAfterIndex={6}
            />
          ) : (
            <EmptyState
              title="No AI tools match your criteria"
              description="Try broadening your category filter or clearing the search query to see all tools."
              actionText="Reset All Filters"
              onAction={resetAllFilters}
            />
          )}

          {/* Bottom AdSlot */}
          {toolsAdSlot && tools.length > 6 && (
            <AdSlot
              slotId={toolsAdSlot}
              label="Featured Partner"
              className="mt-12"
            />
          )}
        </div>
      </div>
    </div>
  );
};
