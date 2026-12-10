import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Clock, ArrowRight, Layers } from 'lucide-react';
import { getAllSeries, getAllSeriesPosts } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeriesCard } from '@/components/series/SeriesCard';

export const SeriesPage: React.FC = () => {
  const seriesList = getAllSeries();
  const allPosts = getAllSeriesPosts();
  const [selectedSeriesSlug, setSelectedSeriesSlug] = useState<string>('all');

  useEffect(() => {
    updatePageSeo({
      title: 'Original Engineering & AI Series | Video Reels & Deep Tech Guides',
      description:
        'Explore original video & blog series by @thefutureguyy.ai. From Localhost to Production cloud engineering to 2 Minute me samjo AI research breakdowns.',
      canonical: '/series',
      jsonLd: [
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Series', url: '/series' },
        ]),
      ],
    });
  }, []);

  const filteredPosts =
    selectedSeriesSlug === 'all'
      ? allPosts
      : allPosts.filter((p) => p.seriesSlug === selectedSeriesSlug);

  return (
    <div className="space-y-10">
      <Breadcrumbs items={[{ label: 'Series', href: '/series' }]} />

      {/* White Bento Hero */}
      <section className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-11 space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-semibold bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
            <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Original Video &amp; Technical Series</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-[46px] font-semibold text-[#111318] dark:text-[#F4F5F8] tracking-[-0.03em] leading-[1.08]">
          Explore Original Series
        </h1>

        <p className="text-[15px] sm:text-[17px] text-[#62666F] dark:text-[#A3A6AF] max-w-2xl leading-relaxed">
          Deep-dive video reels paired with comprehensive technical blog posts. Watch the breakdown on the left, then unpack the systems architecture, research papers, and code implementations on the right.
        </p>
      </section>

      {/* Curated Series Tracks Showcase */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]">
            Featured Series Tracks
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#62666F] dark:text-[#A3A6AF]">
            Browse multi-part technical journeys from systems engineering to frontier AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {seriesList.map((series, index) => {
            const seriesPostsCount = allPosts.filter((p) => p.seriesSlug === series.slug).length;
            const isSignalCard = index % 2 === 1;

            return (
              <div
                key={series.id}
                data-ui="series-track-card"
                className={`group fc-lift relative rounded-[28px] overflow-hidden p-7 sm:p-9 text-white flex flex-col justify-between ${
                  isSignalCard ? 'bg-[#2B59FF]' : 'bg-[#111318]'
                }`}
              >
                {/* Decorative Ring */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-14 -top-14 w-56 h-56 rounded-full border-[44px] ${
                    isSignalCard ? 'border-white/15' : 'border-[#2B59FF]'
                  }`}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold px-3 py-1 rounded-full ${
                        isSignalCard
                          ? 'bg-white/15 text-white'
                          : 'bg-white/10 text-[#9DB7FF]'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{series.badge || 'Curated Series'}</span>
                    </span>
                    <span
                      className={`text-[12.5px] font-semibold px-3 py-1 rounded-full ${
                        isSignalCard
                          ? 'bg-[#111318]/20 text-white'
                          : 'bg-[#222329] text-[#D4D6DC]'
                      }`}
                    >
                      {seriesPostsCount} {seriesPostsCount === 1 ? 'Episode' : 'Episodes'}
                    </span>
                  </div>

                  <h3
                    className={`text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.18] transition-colors ${
                      isSignalCard
                        ? 'text-white'
                        : 'text-white group-hover:text-[#9DB7FF]'
                    }`}
                  >
                    <Link to={`/series/${series.slug}`}>{series.title}</Link>
                  </h3>

                  <p
                    className={`text-[14.5px] leading-relaxed line-clamp-3 ${
                      isSignalCard ? 'text-white/90' : 'text-[#A3A6AF]'
                    }`}
                  >
                    {series.description}
                  </p>
                </div>

                <div className="relative z-10 pt-7 mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div
                    className={`flex items-center gap-1.5 text-[13px] font-medium ${
                      isSignalCard ? 'text-white/85' : 'text-[#A3A6AF]'
                    }`}
                  >
                    <Clock
                      className={`w-4 h-4 ${isSignalCard ? 'text-white' : 'text-[#9DB7FF]'}`}
                      aria-hidden="true"
                    />
                    <span>Video Reel + In-Depth Blog</span>
                  </div>

                  <Link
                    to={`/series/${series.slug}`}
                    className={`fc-btn ${
                      isSignalCard
                        ? 'bg-[#111318] text-white hover:bg-[#1D2028]'
                        : 'bg-white text-[#111318] hover:bg-[#E6ECFF]'
                    }`}
                  >
                    <span>View Episodes</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Episodes Directory with Filter Pills */}
      <section className="space-y-6 pt-2">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]">
              Latest Series Episodes
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#62666F] dark:text-[#A3A6AF]">
              Every episode features an embedded video reel on the left and full technical blog on the right.
            </p>
          </div>

          {/* Segmented Episode Filter Pill Bar */}
          <div
            data-ui="series-filter-pills"
            className="inline-flex flex-wrap items-center gap-1 rounded-[22px] sm:rounded-full bg-white dark:bg-[#111318] p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setSelectedSeriesSlug('all')}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                selectedSeriesSlug === 'all'
                  ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                  : 'text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
              }`}
            >
              All Episodes ({allPosts.length})
            </button>
            {seriesList.map((s) => {
              const count = allPosts.filter((p) => p.seriesSlug === s.slug).length;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSeriesSlug(s.slug)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                    selectedSeriesSlug === s.slug
                      ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                      : 'text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                  }`}
                >
                  {s.title} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPosts.map((post) => (
            <SeriesCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
};
