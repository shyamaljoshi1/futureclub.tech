import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { NewsItem } from '@/types/content';
import { formatReadableDate } from '@/lib/design';

interface NewsCardProps {
  article: NewsItem;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  return (
    <article
      data-ui="news-card"
      className="group rounded-[24px] p-2.5 bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] fc-lift flex flex-col justify-between"
    >
      <div>
        {/* Cover Image */}
        <Link
          to={`/news/${article.slug}`}
          className="relative block aspect-[16/9] w-full rounded-[16px] overflow-hidden bg-[#111318]"
          aria-label={article.title}
        >
          <img
            src={article.coverImage}
            alt={article.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="inline-flex items-center h-6 px-2.5 rounded-full bg-white/95 dark:bg-[#111318]/95 text-[#111318] dark:text-[#F4F5F8] text-xs font-semibold">
              {article.category}
            </span>
          </div>
        </Link>

        {/* Body */}
        <div className="px-2 pt-3.5 pb-2 space-y-2">
          <h3 className="text-lg font-semibold leading-[1.3] tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors line-clamp-2">
            <Link to={`/news/${article.slug}`}>{article.title}</Link>
          </h3>
          <p className="text-sm text-[#62666F] dark:text-[#A3A6AF] line-clamp-2 leading-relaxed">
            {article.summary}
          </p>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="px-2 pt-3 pb-1.5 mt-2 border-t border-[#EEF0F3] dark:border-[#1D2028] flex items-center justify-between gap-2 text-xs text-[#62666F] dark:text-[#A3A6AF]">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
          <span>{formatReadableDate(article.publishedAt)}</span>
        </span>
        <Link
          to={`/news/${article.slug}`}
          className="inline-flex items-center gap-1 h-7 px-3 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] group-hover:bg-[#2B59FF] group-hover:text-white font-semibold transition-colors"
        >
          <span>Read story</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
