import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { getResources, getSiteConfig } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { formatCategoryLabel, formatReadableDate } from '@/lib/design';

export const ResourcesPage: React.FC = () => {
  const resources = getResources();
  const site = getSiteConfig();

  useEffect(() => {
    updatePageSeo({
      title: 'AI Tutorials, Guides & Workflows | The Future Guy AI',
      description:
        'Practical step-by-step guides on prompt engineering, AI developer workflows, Midjourney photorealism, and Instagram content automation.',
      canonical: '/resources',
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Resources', url: '/resources' },
      ]),
    });
  }, [site]);

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Resources', href: '/resources' }]} />

      {/* White Bento Header */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 space-y-3">
        <h1 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111318] dark:text-[#F4F5F8]">
          AI Guides &amp; Workflows
        </h1>
        <p className="text-[15px] sm:text-[17px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed max-w-3xl">
          Tactical tutorials and frameworks for developers, creators, and professionals looking to extract genuine productivity from artificial intelligence.
        </p>
      </header>

      {/* 2-Column Resources Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((res) => (
          <article
            key={res.id}
            className="group fc-lift flex flex-col justify-between bg-white dark:bg-[#111318] rounded-[24px] p-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="fc-pill bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{res.readTime}</span>
                </span>
                <span className="fc-pill bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC] capitalize">
                  {formatCategoryLabel(res.category)}
                </span>
              </div>

              <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors mb-3 leading-snug">
                <Link to={`/resources/${res.slug}`}>{res.title}</Link>
              </h2>

              <p className="text-[14.5px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed mb-6">
                {res.description}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-[12.5px] text-[#8A8E98] dark:text-[#7C808A]">
                Published {formatReadableDate(res.publishedAt)}
              </span>

              <Link
                to={`/resources/${res.slug}`}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors"
              >
                <span>Read Full Guide</span>
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] group-hover:bg-[#2B59FF] group-hover:text-white flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
