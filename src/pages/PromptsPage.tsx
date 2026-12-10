import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, RotateCcw } from 'lucide-react';
import { getPrompts, getCategories, getSiteConfig } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { PromptGrid } from '@/components/prompts/PromptGrid';
import { PromptFilters } from '@/components/prompts/PromptFilters';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { EmptyState } from '@/components/common/EmptyState';
import { AdSlot } from '@/components/ads/AdSlot';

export const PromptsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const site = getSiteConfig();
  const categories = getCategories();

  const categoryParam = searchParams.get('category') || 'all';
  const platformParam = searchParams.get('platform') || 'all';
  const queryParam = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedPlatform, setSelectedPlatform] = useState(platformParam);
  const [searchQuery, setSearchQuery] = useState(queryParam);

  const promptsAdSlot = import.meta.env.VITE_ADSENSE_SLOT_PROMPTS;

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (selectedPlatform !== 'all') params.set('platform', selectedPlatform);
    if (searchQuery.trim() !== '') params.set('search', searchQuery.trim());
    setSearchParams(params, { replace: true });
  }, [selectedCategory, selectedPlatform, searchQuery, setSearchParams]);

  const allPrompts = useMemo(() => getPrompts(), []);
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of allPrompts) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [allPrompts]);

  const prompts = getPrompts({
    category: selectedCategory,
    platform: selectedPlatform,
    search: searchQuery,
  });

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedPlatform !== 'all' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setSearchQuery('');
  };

  useEffect(() => {
    updatePageSeo({
      title: 'AI Prompt Library | ChatGPT, Claude & Midjourney Prompts',
      description:
        'Copy-paste prompt templates for ChatGPT, Claude 3.5, Gemini, and Midjourney v6. Tested for copywriting, coding, and creative generation.',
      canonical: '/prompts',
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Prompts', url: '/prompts' },
      ]),
    });
  }, [site]);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Prompts', href: '/prompts' }]} />

      {/* Top White Bento Header */}
      <section
        data-ui="prompts-directory-header"
        className="bg-white dark:bg-[#111318] rounded-[28px] border border-transparent dark:border-[#252832] p-7 sm:p-10 lg:p-11 flex flex-wrap items-end justify-between gap-6 mb-4"
      >
        <div className="flex-1 min-w-[260px]">
          <h1 className="text-4xl sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.05] text-[#111318] dark:text-[#F4F5F8] mb-2.5">
            Curated AI Prompt Library{' '}
            <span className="text-[#8A8E98]">&amp; Carousels</span>
          </h1>
          <p className="text-sm sm:text-[15.5px] text-[#62666F] dark:text-[#A3A6AF] max-w-2xl leading-relaxed">
            Explore ready-to-use prompt sets and swipeable Instagram carousels from @thefutureguyy.ai. Click any prompt to copy instantly to your clipboard.
          </p>
        </div>

        {/* Pill Search Bar */}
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
              placeholder="Search prompt library by role, task, or keyword..."
              aria-label="Search prompt library"
              className="flex-1 min-w-0 bg-transparent text-sm text-[#111318] dark:text-[#F4F5F8] placeholder-[#8A8E98] dark:placeholder-[#7C808A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1.5 rounded-full text-[#62666F] hover:text-[#111318] dark:text-[#A3A6AF] dark:hover:text-[#F4F5F8] transition-colors"
                aria-label="Clear prompt search"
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
        <PromptFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedPlatform={selectedPlatform}
          onSelectPlatform={setSelectedPlatform}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={prompts.length}
          allPromptsCount={allPrompts.length}
          categoryCounts={categoryCounts}
          instagramUrl={site.instagramUrl}
        />

        {/* Right Main Grid */}
        <div className="flex-1 min-w-0 w-full">
          {/* Status & Reset Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1.5 mb-3">
            <span className="text-sm text-[#62666F] dark:text-[#A3A6AF]">
              Showing{' '}
              <strong className="font-semibold text-[#111318] dark:text-[#F4F5F8] tabular-nums">
                {prompts.length}
              </strong>{' '}
              ready-to-copy prompts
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

          {/* Prompts Content Grid or Empty State */}
          {prompts.length > 0 ? (
            <PromptGrid
              prompts={prompts}
              adSlotId={promptsAdSlot}
              showAdAfterIndex={4}
            />
          ) : (
            <EmptyState
              title="No prompts found matching your filters"
              description="Try selecting 'All AI Models' or clearing your search term to see the complete library."
              actionText="Reset All Filters"
              onAction={resetAllFilters}
            />
          )}

          {/* Bottom AdSlot */}
          {promptsAdSlot && prompts.length > 4 && (
            <AdSlot
              slotId={promptsAdSlot}
              label="Sponsored Prompts"
              className="mt-12"
            />
          )}
        </div>
      </div>
    </div>
  );
};
