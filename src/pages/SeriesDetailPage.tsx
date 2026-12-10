import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlayCircle, Instagram } from 'lucide-react';
import { getSeriesBySlug, getSeriesPosts } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeriesCard } from '@/components/series/SeriesCard';

export const SeriesDetailPage: React.FC = () => {
  const { seriesSlug } = useParams<{ seriesSlug: string }>();
  const navigate = useNavigate();

  const series = getSeriesBySlug(seriesSlug || '');
  const posts = getSeriesPosts(seriesSlug || '');

  useEffect(() => {
    if (!series) {
      navigate('/series', { replace: true });
      return;
    }

    updatePageSeo({
      title: `${series.title} · Video & Blog Series | futureclub.tech`,
      description: series.description,
      canonical: `/series/${series.slug}`,
      jsonLd: [
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Series', url: '/series' },
          { name: series.title, url: `/series/${series.slug}` },
        ]),
      ],
    });
  }, [series, navigate]);

  if (!series) return null;

  return (
    <div className="space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Series', href: '/series' },
          { label: series.title, href: `/series/${series.slug}` },
        ]}
      />

      {/* Dark Bento Hero with Signal Blue Ring */}
      <section
        data-ui="series-hero"
        className="relative overflow-hidden p-7 sm:p-11 rounded-[28px] bg-[#111318] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full border-[48px] border-[#2B59FF]"
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="fc-pill bg-[#2B59FF] text-white">
                <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{series.badge || 'Curated Series'}</span>
              </span>
              <span className="fc-pill bg-[#222329] text-[#D4D6DC]">
                {posts.length} {posts.length === 1 ? 'Episode' : 'Episodes'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-[46px] font-semibold text-white tracking-[-0.03em] leading-[1.08]">
              {series.title}
            </h1>

            <p className="text-[15px] sm:text-[17px] text-[#A3A6AF] leading-relaxed">
              {series.description}
            </p>
          </div>

          <div className="flex-shrink-0">
            <a
              href="https://www.instagram.com/thefutureguyy.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="fc-btn bg-white text-[#111318] hover:bg-[#E6ECFF]"
            >
              <Instagram className="w-4 h-4 text-[#2B59FF]" aria-hidden="true" />
              <span>Watch on @thefutureguyy.ai</span>
            </a>
          </div>
        </div>
      </section>

      {/* Episodes Grid */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]">
            All Episodes in this Series
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#62666F] dark:text-[#A3A6AF]">
            Select an episode below to watch the embedded reel and read the deep technical blog post.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <SeriesCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
};

