import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { NewsItem } from '@/types/content';
import { NewsCard } from './NewsCard';

interface NewsGridProps {
  newsList: NewsItem[];
  categories: string[];
}

export const NewsGrid: React.FC<NewsGridProps> = ({ newsList, categories }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredNews = newsList.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Search and Category Filters Bento Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white dark:bg-[#111318] rounded-[24px] p-3 border border-[#E2E4EA] dark:border-[#252832]">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`h-9 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#111318] dark:bg-[#F4F5F8] text-white dark:text-[#111318]'
                : 'bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8]'
            }`}
          >
            All News ({newsList.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`h-9 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#111318] dark:bg-[#F4F5F8] text-white dark:text-[#111318]'
                  : 'bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pill Search Input */}
        <div className="relative w-full md:w-72 flex-shrink-0">
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8E98]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news..."
            aria-label="Search news articles"
            className="w-full h-10 pl-10 pr-9 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-sm text-[#111318] dark:text-[#F4F5F8] placeholder-[#8A8E98] dark:placeholder-[#7C808A] focus:outline-none focus:border-[#2B59FF]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear news search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8E98] hover:text-[#111318] dark:hover:text-[#F4F5F8]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredNews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNews.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-[#111318] rounded-[28px] border border-[#E2E4EA] dark:border-[#252832] p-8">
          <p className="text-base text-[#62666F] dark:text-[#A3A6AF] mb-4">
            No news articles found matching your criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="fc-btn bg-[#2B59FF] text-white hover:bg-[#1F3FC2]"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};
