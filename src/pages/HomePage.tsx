import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import {
  getSiteConfig,
  getCategories,
  getTools,
  getPrompts,
  getCollections,
  getAllSeriesPosts,
  getFeaturedTodayNews,
} from '@/lib/data';
import { updatePageSeo, getWebsiteSchema, getOrganizationSchema } from '@/lib/seo';
import {
  TILE_SWATCHES,
  getSwatchForKey,
  getInitials,
  getCategoryMonogram,
  formatCategoryLabel,
} from '@/lib/design';
import { ToolGrid } from '@/components/tools/ToolGrid';
import { PromptGrid } from '@/components/prompts/PromptGrid';
import { SectionHeading } from '@/components/common/SectionHeading';
import { InstagramCTA } from '@/components/common/InstagramCTA';
import { NewsCarousel } from '@/components/news/NewsCarousel';
import { AdSlot } from '@/components/ads/AdSlot';

export const HomePage: React.FC = () => {
  const site = getSiteConfig();
  const categories = getCategories();
  const trendingTools = getTools({ trending: true, limit: 6 });
  const recentTools = getTools({ sort: 'newest', limit: 6 });
  const freeTools = getTools({ pricing: 'free', limit: 6 });
  const featuredPrompts = getPrompts({ featured: true, limit: 4 });
  const collections = getCollections(true).slice(0, 3);
  const seriesPosts = getAllSeriesPosts().slice(0, 3);
  const featuredTodayNews = getFeaturedTodayNews();

  const [toolFilterTab, setToolFilterTab] = useState<'trending' | 'recent' | 'free'>('trending');

  const homeAdSlot1 = import.meta.env.VITE_ADSENSE_SLOT_HOME;

  useEffect(() => {
    updatePageSeo({
      title: site.tagline,
      description: site.subheadline,
      canonical: '/',
      jsonLd: [getWebsiteSchema(), getOrganizationSchema()],
    });
  }, [site]);

  const latestPost = seriesPosts[0];
  const displayedTools =
    toolFilterTab === 'trending'
      ? trendingTools
      : toolFilterTab === 'recent'
      ? recentTools
      : freeTools;

  return (
    <div className="space-y-12 sm:space-y-16 pt-2 sm:pt-4">
      {/* 1. Hero Bento Split */}
      <section aria-label="Featured discovery" className="flex flex-col lg:flex-row gap-4">
        {/* Left White Card */}
        <div className="flex-[1.25] min-w-0 bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-11 lg:p-12 flex flex-col justify-between gap-6 border border-[#E2E4EA] dark:border-[#252832]">
          <div className="flex flex-col gap-6">
            {/* Status Pill */}
            <div className="self-start h-7 px-3 rounded-full bg-[#E6ECFF] dark:bg-[#182348] text-[#1F3FC2] dark:text-[#9DB7FF] text-[13px] font-semibold inline-flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-[#2B59FF] dark:bg-[#9DB7FF]"
                aria-hidden="true"
              />
              <span>Independent AI discovery · updated daily</span>
            </div>

            {/* Hero Display Headline */}
            <h1 className="text-[40px] sm:text-6xl xl:text-[72px] font-semibold leading-[1.03] tracking-[-0.035em] text-[#111318] dark:text-[#F4F5F8] max-w-[14ch]">
              Find the AI that actually{' '}
              <span className="text-[#8A8E98] dark:text-[#7C808A]">does the work.</span>
            </h1>

            {/* Lead Paragraph */}
            <p className="text-base sm:text-lg leading-[1.55] text-[#62666F] dark:text-[#A3A6AF] max-w-[54ch]">
              {site.subheadline}
            </p>

            {/* Primary & Secondary CTA Pills */}
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/tools"
                className="fc-btn bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318] hover:opacity-90"
              >
                <span>Browse AI tools</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/prompts"
                className="fc-btn bg-white dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[#111318] dark:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#22252F]"
              >
                Prompt library
              </Link>
            </div>
          </div>

          {/* Bottom Strip Inside Hero Card: Trending This Week */}
          {trendingTools.length > 0 && (
            <div className="mt-2 pt-5 border-t border-[#E2E4EA] dark:border-[#252832]">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#62666F] dark:text-[#A3A6AF] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                <span>Trending this week</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {trendingTools.slice(0, 3).map((tool, idx) => {
                  const swatch = getSwatchForKey(tool.slug || tool.name, idx);
                  return (
                    <Link
                      key={tool.id}
                      to={`/tools/${tool.slug}`}
                      className="fc-lift group flex items-center gap-3 rounded-[18px] p-2 bg-[#F4F5F8] dark:bg-[#181B22] hover:bg-[#E6E8EE] dark:hover:bg-[#22252F] transition-colors min-w-0"
                    >
                      <div
                        className={`w-[52px] h-[52px] rounded-[14px] flex-shrink-0 grid place-items-center font-semibold text-base tracking-[-0.02em] ${swatch.bgClass} ${swatch.fgClass}`}
                      >
                        {getInitials(tool.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors truncate">
                          {tool.name}
                        </div>
                        <div className="text-xs text-[#62666F] dark:text-[#A3A6AF] capitalize truncate">
                          {tool.pricing} · {formatCategoryLabel(tool.category)}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Stack: Dark AI News Carousel + Signal Blue Series Spotlight */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          {featuredTodayNews.length > 0 && (
            <NewsCarousel newsItems={featuredTodayNews} />
          )}

          {latestPost && (
            <Link
              to={`/series/${latestPost.seriesSlug}/${latestPost.slug}`}
              className="fc-lift group flex items-center gap-4 p-[18px] rounded-[28px] bg-[#2B59FF] hover:bg-[#1F3FC2] text-white transition-colors"
            >
              <div className="w-16 h-16 rounded-[18px] bg-white/15 font-bold text-2xl grid place-items-center flex-shrink-0 tracking-[-0.02em]">
                {String(latestPost.episodeNumber).padStart(2, '0')}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-white/80 mb-0.5">
                  New in Original Series
                </div>
                <div className="text-[15px] sm:text-base font-semibold leading-[1.3] text-white line-clamp-2">
                  {latestPost.title}
                </div>
              </div>
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-white text-[#2B59FF] grid place-items-center flex-shrink-0 group-hover:scale-105 transition-transform"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* 2. Browse by Category */}
      <section aria-labelledby="featured-categories-heading">
        <SectionHeading
          title="Browse by Category"
          subtitle="Explore artificial intelligence tools organized by real daily applications and workflows."
          linkText="View all tools"
          linkHref="/tools"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {categories.slice(0, 8).map((cat, idx) => {
            const swatch = TILE_SWATCHES[idx % TILE_SWATCHES.length];
            return (
              <Link
                key={cat.id}
                to={`/tools?category=${cat.slug}`}
                className="fc-lift group flex items-center gap-4 p-3.5 bg-white dark:bg-[#111318] rounded-[22px] border border-[#E2E4EA] dark:border-[#252832]"
              >
                <div
                  className={`w-16 h-16 rounded-[16px] flex-shrink-0 grid place-items-center font-semibold text-lg tracking-[-0.02em] ${swatch.bgClass} ${swatch.fgClass}`}
                >
                  {getCategoryMonogram(cat.slug)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors truncate">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#62666F] dark:text-[#A3A6AF] line-clamp-2 leading-[1.4] mt-0.5">
                    {cat.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] group-hover:bg-[#2B59FF] group-hover:text-white grid place-items-center flex-shrink-0 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Trending AI Tools with Interactive Pill Switcher */}
      <section aria-labelledby="trending-tools-heading">
        <SectionHeading
          title="Trending AI Tools"
          subtitle="The tools experiencing the highest adoption across development, writing, and design."
          linkText="Explore all tools"
          linkHref="/tools"
          className="mb-4"
        />

        <div
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] mb-6"
          role="tablist"
          aria-label="Filter AI tools view"
        >
          {[
            { id: 'trending' as const, label: 'Trending' },
            { id: 'recent' as const, label: 'Recently added' },
            { id: 'free' as const, label: 'Free only' },
          ].map((tab) => {
            const isActive = toolFilterTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setToolFilterTab(tab.id)}
                className={`h-8 px-4 rounded-full text-[13px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318]'
                    : 'text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <ToolGrid tools={displayedTools} />
      </section>

      {/* AdSlot 1 between discovery sections */}
      {homeAdSlot1 && <AdSlot slotId={homeAdSlot1} label="Featured Technology Partner" />}

      {/* 4. Curated AI Prompts */}
      <section aria-labelledby="featured-prompts-heading">
        <SectionHeading
          title="Curated AI Prompts"
          subtitle="Copy-paste prompts engineered for ChatGPT, Claude 3.5, and Midjourney."
          linkText="Explore entire prompt library"
          linkHref="/prompts"
        />
        <PromptGrid prompts={featuredPrompts} />
      </section>

      {/* 5. Split Dark Series Bento + Curated Collections */}
      <section
        aria-label="Original Series and Curated Collections"
        className="flex flex-col lg:flex-row gap-4"
      >
        {/* Left Dark Bento: Original Series */}
        {seriesPosts.length > 0 && (
          <div className="flex-[1.3] min-w-0 bg-[#111318] text-white rounded-[28px] p-7 sm:p-10 flex flex-col justify-between gap-6 border border-transparent dark:border-[#252832]">
            <div>
              <span className="inline-flex items-center h-7 px-3 rounded-full bg-[#2B59FF] text-white text-[13px] font-semibold">
                Original Engineering &amp; AI Series
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] mt-4 mb-2 text-white">
                Localhost to Production &amp; Technical Breakdowns
              </h2>
              <p className="text-sm sm:text-base text-[#A3A6AF] leading-relaxed max-w-xl">
                Deep-dive video reels paired with comprehensive technical breakdowns and architecture guides.
              </p>
            </div>

            <div className="space-y-2.5">
              {seriesPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/series/${post.seriesSlug}/${post.slug}`}
                  className="group flex items-center gap-3.5 rounded-[18px] border border-[#2C2E35] bg-[#181B22]/60 hover:bg-[#1E222B] hover:border-[#3A3E4A] p-3 transition-colors"
                >
                  <div className="w-11 h-11 rounded-[12px] bg-[#222329] text-[#9DB7FF] font-semibold text-sm grid place-items-center flex-shrink-0">
                    {String(post.episodeNumber).padStart(2, '0')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white group-hover:text-[#9DB7FF] transition-colors line-clamp-1">
                      {post.title}
                    </div>
                    <div className="text-xs text-[#A3A6AF] mt-0.5">
                      {post.publishedAt} · {post.readTime}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-white text-[#111318] group-hover:bg-[#2B59FF] group-hover:text-white grid place-items-center flex-shrink-0 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                </Link>
              ))}
            </div>

            <Link
              to="/series"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9DB7FF] hover:text-white transition-colors self-start"
            >
              <span>Explore all series</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Right White Bento: Curated Collections */}
        <div className="flex-1 min-w-0 bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-5 border border-[#E2E4EA] dark:border-[#252832]">
          <div>
            <h2
              id="curated-collections-heading"
              className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#111318] dark:text-[#F4F5F8]"
            >
              Curated Collections
            </h2>
            <p className="text-sm text-[#62666F] dark:text-[#A3A6AF] leading-relaxed mt-1.5">
              Hand-picked tool and prompt bundles structured for specific roles and outcomes.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {collections.map((col) => (
              <Link
                key={col.id}
                to={`/collections/${col.slug}`}
                className="fc-lift group flex items-center gap-3.5 bg-[#F4F5F8] dark:bg-[#181B22] hover:bg-[#E6E8EE] dark:hover:bg-[#22252F] rounded-[20px] p-3.5 transition-colors"
              >
                {/* 3 Overlapping Rounded Squares */}
                <div className="flex items-center -space-x-2 flex-shrink-0" aria-hidden="true">
                  <span className="w-8 h-8 rounded-[10px] bg-[#2B59FF] ring-2 ring-[#F4F5F8] dark:ring-[#181B22]" />
                  <span className="w-8 h-8 rounded-[10px] bg-[#111318] dark:bg-[#2A2F3D] ring-2 ring-[#F4F5F8] dark:ring-[#181B22]" />
                  <span className="w-8 h-8 rounded-[10px] bg-[#B8C6FF] ring-2 ring-[#F4F5F8] dark:ring-[#181B22]" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors truncate">
                    {col.title}
                  </h3>
                  <p className="text-xs text-[#62666F] dark:text-[#A3A6AF] mt-0.5">
                    {col.toolIds.length} Tools
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-white dark:bg-[#111318] text-[#111318] dark:text-[#F4F5F8] group-hover:bg-[#2B59FF] group-hover:text-white grid place-items-center flex-shrink-0 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>

          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline self-start"
          >
            <span>View all collections</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Recently Added Tools Directory Section */}
      <section aria-labelledby="recent-tools-heading">
        <SectionHeading
          title="Recently Added to Directory"
          subtitle="New generative video models, AI code editors, and workflow orchestrators."
          linkText="View directory"
          linkHref="/tools?sort=newest"
        />
        <ToolGrid tools={recentTools} />
      </section>

      {/* 6. Instagram Community CTA & Editorial Updates */}
      <InstagramCTA />

      <section
        aria-labelledby="editorial-updates-heading"
        className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-9 border border-[#E2E4EA] dark:border-[#252832]"
      >
        <div className="max-w-2xl">
          <h3
            id="editorial-updates-heading"
            className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8] mb-2"
          >
            Stay Updated with The Future Guy AI
          </h3>
          <p className="text-sm sm:text-[15px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed mb-5">
            We publish new verified AI tools, workflow prompts, and tutorials every week. Follow our direct channels to keep your workflow updated.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fc-btn bg-[#2B59FF] text-white hover:bg-[#1F3FC2]"
            >
              <span>Follow {site.instagramHandle} on Instagram</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/resources"
              className="fc-btn bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] hover:bg-[#E6E8EE] dark:hover:bg-[#22252F]"
            >
              Read Editorial Guides
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
