import React from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import type { Category } from '@/types/content';

interface ToolFiltersProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedPricing: string;
  onSelectPricing: (pricing: 'free' | 'freemium' | 'paid' | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: 'newest' | 'alphabetical' | 'featured';
  onSortChange: (sort: 'newest' | 'alphabetical' | 'featured') => void;
  totalCount: number;
  allToolsCount?: number;
  categoryCounts?: Record<string, number>;
  instagramUrl?: string;
}

const PRICING_OPTIONS: Array<{
  id: 'all' | 'free' | 'freemium' | 'paid';
  label: string;
}> = [
  { id: 'all', label: 'All' },
  { id: 'free', label: 'Free' },
  { id: 'freemium', label: 'Freemium' },
  { id: 'paid', label: 'Paid' },
];

export const ToolFilters: React.FC<ToolFiltersProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedPricing,
  onSelectPricing,
  searchQuery,
  onSearchChange,
  totalCount,
  allToolsCount,
  categoryCounts,
  instagramUrl = 'https://www.instagram.com/thefutureguyy.ai/',
}) => {
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedPricing !== 'all' ||
    searchQuery.trim() !== '';

  const handleReset = () => {
    onSelectCategory('all');
    onSelectPricing('all');
    onSearchChange('');
  };

  return (
    <aside
      data-ui="tool-filters"
      aria-label="Tool directory filters"
      className="w-full lg:w-[290px] flex-shrink-0 flex flex-col gap-4"
    >
      {/* Category List Card */}
      <div
        data-ui="tool-filters-category"
        className="bg-white dark:bg-[#111318] rounded-[24px] border border-transparent dark:border-[#252832] p-3"
      >
        <div className="px-3 pt-1.5 pb-2 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-[#62666F] dark:text-[#A3A6AF]">
            Categories
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`px-3.5 py-2 lg:py-2.5 rounded-full lg:rounded-[14px] text-[13.5px] font-medium transition-colors inline-flex items-center justify-between gap-2 lg:w-full text-left ${
              selectedCategory === 'all'
                ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                : 'bg-[#F4F5F8] lg:bg-transparent text-[#3A3D46] dark:bg-[#181B22] lg:dark:bg-transparent dark:text-[#D4D6DC] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
            }`}
          >
            <span className="truncate">All Categories</span>
            <span
              className={`text-xs tabular-nums ${
                selectedCategory === 'all'
                  ? 'text-white/80'
                  : 'text-[#8A8E98] dark:text-[#7C808A]'
              }`}
            >
              {allToolsCount ?? totalCount}
            </span>
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            const count = categoryCounts ? (categoryCounts[cat.slug] ?? 0) : undefined;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                aria-pressed={isSelected}
                className={`px-3.5 py-2 lg:py-2.5 rounded-full lg:rounded-[14px] text-[13.5px] font-medium transition-colors inline-flex items-center justify-between gap-2 lg:w-full text-left ${
                  isSelected
                    ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                    : 'bg-[#F4F5F8] lg:bg-transparent text-[#3A3D46] dark:bg-[#181B22] lg:dark:bg-transparent dark:text-[#D4D6DC] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                {count !== undefined && (
                  <span
                    className={`text-xs tabular-nums ${
                      isSelected
                        ? 'text-white/80'
                        : 'text-[#8A8E98] dark:text-[#7C808A]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pricing Segmented Pill Card */}
      <div
        data-ui="tool-filters-pricing"
        className="bg-white dark:bg-[#111318] rounded-[24px] border border-transparent dark:border-[#252832] p-4 space-y-2.5"
      >
        <span className="block text-[13px] font-semibold text-[#62666F] dark:text-[#A3A6AF]">
          Pricing
        </span>

        <div className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[16px] p-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1">
          {PRICING_OPTIONS.map((option) => {
            const isActive = selectedPricing === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectPricing(option.id)}
                aria-pressed={isActive}
                className={`h-9 px-3 rounded-full text-[13px] font-semibold transition-colors inline-flex items-center justify-center ${
                  isActive
                    ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                    : 'text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-white/80 dark:hover:bg-[#22252F]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dark Promo Card */}
      <div
        data-ui="tool-filters-cta"
        className="relative overflow-hidden bg-[#111318] rounded-[24px] border border-transparent dark:border-[#252832] p-5 text-white space-y-3"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 w-28 h-28 rounded-full border-[18px] border-[#2B59FF]/30"
        />
        <h2 className="relative z-10 text-[16px] font-semibold leading-snug text-white">
          Found a tool worth testing?
        </h2>
        <p className="relative z-10 text-[13px] text-[#A3A6AF] leading-relaxed">
          Send it over and we will test the workflow and feature the breakdown.
        </p>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center justify-center gap-1.5 h-[40px] px-4 rounded-full bg-[#2B59FF] hover:bg-[#1F3FC2] text-white text-[13px] font-semibold transition-colors"
        >
          <span>DM @thefutureguyy.ai</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
};
