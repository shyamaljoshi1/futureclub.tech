import React, { useEffect } from 'react';
import { getAllNews, getNewsCategories } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { NewsGrid } from '@/components/news/NewsGrid';

export const NewsPage: React.FC = () => {
  const allNews = getAllNews({ status: 'published' });
  const categories = getNewsCategories();

  useEffect(() => {
    updatePageSeo({
      title: 'AI News | futureclub.tech',
      description:
        'Stay updated with daily artificial intelligence news, frontier model releases, autonomous agent breakthroughs, and open-source developer updates.',
      canonical: '/news',
      jsonLd: [
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'AI News', url: '/news' },
        ]),
      ],
    });
  }, []);

  return (
    <div className="space-y-6 py-2 sm:py-4">
      {/* White Bento Header */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 border border-[#E2E4EA] dark:border-[#252832]">
        <Breadcrumbs
          items={[{ label: 'AI News' }]}
          className="mb-4"
        />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <h1
              id="news-heading"
              className="text-3xl sm:text-5xl font-semibold text-[#111318] dark:text-[#F4F5F8] tracking-[-0.03em] leading-[1.08]"
            >
              AI News
            </h1>
            <p className="text-sm sm:text-base text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
              Verified daily intelligence on frontier model releases, autonomous agent breakthroughs, and open-source developer updates.
            </p>
          </div>

          <span className="self-start sm:self-end fc-pill bg-[#E6ECFF] dark:bg-[#182348] text-[#1F3FC2] dark:text-[#9DB7FF]">
            {allNews.length} {allNews.length === 1 ? 'Briefing' : 'Briefings'}
          </span>
        </div>
      </header>

      {/* News Archive & Directory */}
      <section aria-labelledby="news-heading">
        <NewsGrid newsList={allNews} categories={categories} />
      </section>
    </div>
  );
};
