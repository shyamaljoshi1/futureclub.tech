import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { getCollections, getSiteConfig } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';

export const CollectionsPage: React.FC = () => {
  const collections = getCollections();
  const site = getSiteConfig();

  useEffect(() => {
    updatePageSeo({
      title: 'Curated AI Collections & Toolkits | The Future Guy AI',
      description:
        'Hand-picked toolkits and prompt collections for developers, content creators, college students, and marketing teams.',
      canonical: '/collections',
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Collections', url: '/collections' },
      ]),
    });
  }, [site]);

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Collections', href: '/collections' }]} />

      {/* White Bento Header */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 space-y-3">
        <h1 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111318] dark:text-[#F4F5F8]">
          Curated AI Toolkits &amp; Collections
        </h1>
        <p className="text-[15px] sm:text-[17px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed max-w-3xl">
          Comprehensive bundles bringing together verified tools and matching prompt workflows for specific objectives.
        </p>
      </header>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {collections.map((col) => (
          <Link
            key={col.id}
            to={`/collections/${col.slug}`}
            className="group fc-lift flex flex-col justify-between bg-white dark:bg-[#111318] rounded-[24px] p-6"
          >
            <div>
              {/* 3-Swatch Overlapping Stack Icon + Count Pill */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center -space-x-2.5" aria-hidden="true">
                  <span className="w-9 h-9 rounded-[12px] bg-[#2B59FF] ring-2 ring-white dark:ring-[#111318] flex items-center justify-center text-white">
                    <Layers className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-[12px] bg-[#111318] dark:bg-[#252832] ring-2 ring-white dark:ring-[#111318]" />
                  <span className="w-9 h-9 rounded-[12px] bg-[#B8C6FF] ring-2 ring-white dark:ring-[#111318]" />
                </div>

                <span className="fc-pill bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
                  {col.toolIds.length} Tools · {col.promptIds.length} Prompts
                </span>
              </div>

              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors mb-2.5 leading-snug">
                {col.title}
              </h2>

              <p className="text-[14px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed mb-6">
                {col.description}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between text-[13.5px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors">
              <span>Explore Collection</span>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] group-hover:bg-[#2B59FF] group-hover:text-white flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
