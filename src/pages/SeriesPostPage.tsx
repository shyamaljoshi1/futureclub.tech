import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  PlayCircle,
  Clock,
  Tag,
  ExternalLink,
  Instagram,
  Copy,
  Check,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Sparkles,
  Zap,
  BookmarkCheck,
  HelpCircle,
  Plus,
  Minus,
  Search,
  Terminal,
} from 'lucide-react';
import type { SeriesPostFaq } from '@/types/content';
import { getSeriesPostBySlug, getSeriesPosts } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema, getSeriesPostSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { InstagramReelEmbed } from '@/components/common/InstagramReelEmbed';
import { FutureClubLogo } from '@/components/common/FutureClubLogo';
import { trackExternalVisit } from '@/lib/analytics';
import { formatReadableDate } from '@/lib/design';

// Dark Code Terminal with Header + Copy Button
const CodeBlockTerminal: React.FC<{
  code: string;
  label?: string;
  roundedClass?: string;
}> = ({ code, label = 'Code Execution / Subspace Direction Script', roundedClass = 'rounded-[20px]' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code', err);
    }
  };

  return (
    <div
      data-ui="code-terminal"
      className={`bg-[#111318] dark:bg-[#0B0D12] border border-[#252832] ${roundedClass} overflow-hidden`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#181B22] border-b border-[#252832]">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-[#9DB7FF] flex-shrink-0" aria-hidden="true" />
          <span className="text-[12px] font-mono text-[#A3A6AF] truncate">
            {label}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#22252F] hover:bg-[#2B59FF] text-white text-[11.5px] font-semibold transition-colors flex-shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#4ADE80]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-[#9DB7FF]" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 sm:p-5 text-[13.5px] font-mono text-[#F4F5F8] overflow-x-auto select-all leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

// Interactive Interview Questions & FAQ Accordion Component
const SeriesFaqAccordion: React.FC<{
  faqs: SeriesPostFaq[];
  episodeNumber?: number;
  isDockerMasterclass?: boolean;
}> = ({ faqs, episodeNumber, isDockerMasterclass = false }) => {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set([0]));
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    ...(Array.from(new Set(faqs.map((f) => f.category).filter(Boolean))) as string[]),
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      (faq.codeSnippet && faq.codeSnippet.toLowerCase().includes(q));
    const matchesCat = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const toggleItem = (originalIdx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(originalIdx)) {
        next.delete(originalIdx);
      } else {
        next.add(originalIdx);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenIndices(new Set(faqs.map((_, i) => i)));
  };

  const collapseAll = () => {
    setOpenIndices(new Set());
  };

  const isAllExpanded = openIndices.size === faqs.length && faqs.length > 0;
  const isAllCollapsed = openIndices.size === 0;

  return (
    <section
      data-ui="series-faq-accordion"
      id="docker-interview-questions"
      className="scroll-mt-24 bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 space-y-6"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="fc-pill bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Interview prep</span>
          </span>
          <span className="text-[12px] font-semibold tracking-wide text-[#2B59FF] dark:text-[#9DB7FF]">
            {faqs.length} INTERVIEW QUESTIONS &amp; ANSWERS
          </span>
        </div>

        <h2 className="text-[26px] sm:text-[28px] font-semibold text-[#111318] dark:text-[#F4F5F8] leading-[1.2] tracking-[-0.025em]">
          {isDockerMasterclass
            ? 'Docker Masterclass: 30 Real-World Interview Questions & Answers'
            : `Episode ${episodeNumber ?? ''} Interview Prep & Quiz: ${faqs.length} Real-World Questions`}
        </h2>

        <p className="text-[14.5px] sm:text-[15.5px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
          Click any question below to reveal the answer, architecture breakdown, and code commands. Use the search bar or category filters to find specific topics.
        </p>
      </div>

      {/* Search Pill & Segmented Expand/Collapse Track */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#8A8E98] dark:text-[#7C808A]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search Docker interview questions"
              placeholder={
                isDockerMasterclass
                  ? 'Search 30 Docker questions (e.g. cgroups, CMD vs ENTRYPOINT, volumes)...'
                  : `Search ${faqs.length} interview questions & quiz breakdowns...`
              }
              className="w-full h-[44px] pl-11 pr-4 text-[13.5px] rounded-full bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] placeholder-[#8A8E98] dark:placeholder-[#7C808A] border border-transparent focus:border-[#2B59FF] focus:outline-none transition-colors"
            />
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] self-start sm:self-auto flex-shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                isAllExpanded
                  ? 'bg-[#111318] text-white dark:bg-[#2B59FF]'
                  : 'text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8]'
              }`}
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                isAllCollapsed
                  ? 'bg-[#111318] text-white dark:bg-[#2B59FF]'
                  : 'text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8]'
              }`}
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                    : 'bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Accordion Questions List */}
      <div className="space-y-2.5 pt-1">
        {filteredFaqs.length === 0 ? (
          <div className="p-7 text-center text-[14px] text-[#62666F] dark:text-[#A3A6AF] bg-[#F4F5F8] dark:bg-[#181B22] rounded-[18px]">
            No questions matched your search query. Try typing another keyword.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const originalIndex = faqs.indexOf(faq);
            const isOpen = openIndices.has(originalIndex);

            return (
              <div
                key={originalIndex}
                data-ui="faq-item"
                className="rounded-[18px] bg-[#F4F5F8] dark:bg-[#181B22] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(originalIndex)}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 flex items-start justify-between gap-4 text-left hover:bg-[#E6E8EE]/60 dark:hover:bg-[#22252F]/70 transition-colors"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="font-mono text-[13px] font-semibold text-[#2B59FF] dark:text-[#9DB7FF]">
                        Q{originalIndex + 1}
                      </code>
                      {faq.category && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white dark:bg-[#111318] text-[#62666F] dark:text-[#A3A6AF]">
                          {faq.category}
                        </span>
                      )}
                    </div>
                    <h3 className="text-[15.5px] sm:text-[16.5px] font-semibold text-[#111318] dark:text-[#F4F5F8] leading-snug">
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-[#2B59FF] text-white'
                        : 'bg-white dark:bg-[#111318] text-[#111318] dark:text-[#F4F5F8]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    data-ui="faq-answer"
                    className="px-4 pb-5 sm:px-5 sm:pb-6 pt-1 text-[14.5px] sm:text-[15px] text-[#3A3D46] dark:text-[#D4D6DC] leading-relaxed space-y-4"
                  >
                    <div className="whitespace-pre-wrap font-sans pt-1">{faq.answer}</div>

                    {faq.codeSnippet && (
                      <CodeBlockTerminal
                        code={faq.codeSnippet}
                        label={`Command / Snippet · Q${originalIndex + 1}`}
                        roundedClass="rounded-[16px]"
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export const SeriesPostPage: React.FC = () => {
  const { seriesSlug, postSlug } = useParams<{ seriesSlug?: string; postSlug?: string }>();
  const navigate = useNavigate();
  const [copiedLink, setCopiedLink] = useState(false);

  // Support both /series/:seriesSlug/:postSlug and /series/:postSlug
  const slugToLookup = postSlug || seriesSlug || '';
  const post = getSeriesPostBySlug(slugToLookup);

  const faqs = useMemo(() => {
    if (!post) return [];
    return post.faqs && post.faqs.length > 0
      ? post.faqs
      : post.sections.flatMap((s) => s.faqs || []);
  }, [post]);

  const seriesEpisodes = useMemo(() => {
    if (!post) return [];
    return [...getSeriesPosts(post.seriesSlug)].sort(
      (a, b) => a.episodeNumber - b.episodeNumber
    );
  }, [post]);

  const chapterItems = useMemo(() => {
    if (!post) return [];
    const items = post.sections.map((section, idx) => ({
      id: section.id,
      indexLabel: String(idx + 1).padStart(2, '0'),
      title: section.title,
    }));
    if (faqs.length > 0) {
      items.push({
        id: 'docker-interview-questions',
        indexLabel: String(post.sections.length + 1).padStart(2, '0'),
        title: `${faqs.length} Interview Questions & Answers`,
      });
    }
    return items;
  }, [post, faqs.length]);

  const [activeSectionId, setActiveSectionId] = useState<string>(
    post?.sections[0]?.id || ''
  );

  useEffect(() => {
    if (post?.sections[0]?.id) {
      setActiveSectionId(post.sections[0].id);
    }
  }, [post?.slug]);

  useEffect(() => {
    if (!post) {
      navigate('/series', { replace: true });
      return;
    }

    updatePageSeo({
      title: post.seo.title,
      description: post.seo.description,
      canonical: `/series/${post.seriesSlug}/${post.slug}`,
      ogImage: post.coverImage || post.reelThumbnail,
      jsonLd: [
        getSeriesPostSchema(post),
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Series', url: '/series' },
          { name: post.seriesTitle, url: `/series/${post.seriesSlug}` },
          { name: post.title, url: `/series/${post.seriesSlug}/${post.slug}` },
        ]),
      ],
    });
  }, [post, navigate]);

  // Observe section elements in viewport for active TOC highlight (SSR-safe)
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window) || chapterItems.length === 0) {
      return;
    }
    const elements = chapterItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapterItems]);

  if (!post) return null;

  const currentEpIndex = seriesEpisodes.findIndex((ep) => ep.slug === post.slug);
  const progressPercent =
    seriesEpisodes.length > 0 && currentEpIndex >= 0
      ? Math.round(((currentEpIndex + 1) / seriesEpisodes.length) * 100)
      : 100;

  const prevEpisode = currentEpIndex > 0 ? seriesEpisodes[currentEpIndex - 1] : null;
  const nextEpisode =
    currentEpIndex >= 0 && currentEpIndex < seriesEpisodes.length - 1
      ? seriesEpisodes[currentEpIndex + 1]
      : null;

  const handleCopyLink = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard || typeof window === 'undefined') {
      return;
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL', err);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Series', href: '/series' },
          { label: post.seriesTitle, href: `/series/${post.seriesSlug}` },
          { label: post.title, href: `/series/${post.seriesSlug}/${post.slug}` },
        ]}
      />

      {/* Top Bento Split */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Dark Bento Header Card */}
        <header
          data-ui="series-post-header"
          className="flex-[1.7] min-w-0 rounded-[28px] bg-[#111318] p-7 sm:p-11 text-white relative overflow-hidden flex flex-col justify-between gap-6"
        >
          {/* Signal Blue Decorative Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full border-[48px] border-[#2B59FF]"
          />

          <div className="relative z-10 space-y-5">
            {/* Pills Row */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/series/${post.seriesSlug}`}
                className="fc-pill bg-[#2B59FF] text-white hover:bg-[#1F3FC2] transition-colors"
              >
                <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{post.seriesTitle}</span>
              </Link>

              <span className="fc-pill bg-[#222329] text-white">
                Episode {post.episodeNumber}
              </span>

              <span className="fc-pill bg-[#1B1D24] text-[#9DB7FF]">
                <Tag className="w-3 h-3" aria-hidden="true" />
                <span>{post.category}</span>
              </span>

              <span className="fc-pill bg-[#1B1D24] text-[#D4D6DC]">
                <Clock className="w-3 h-3 text-[#9DB7FF]" aria-hidden="true" />
                <span>{post.readTime}</span>
              </span>

              <span className="fc-pill bg-[#1B1D24] text-[#A3A6AF]">
                {formatReadableDate(post.publishedAt)}
              </span>
            </div>

            {/* Bold Display Title */}
            <h1 className="text-3xl sm:text-[46px] font-semibold text-white leading-[1.08] tracking-[-0.03em]">
              {post.title}
            </h1>

            {/* Subtitle / Description */}
            <p className="text-[15px] sm:text-[17px] text-[#A3A6AF] font-normal leading-relaxed max-w-3xl">
              {post.subtitle || post.description}
            </p>
          </div>

          {/* Author & Action Pills Row */}
          <div
            data-ui="post-meta-footer"
            className="relative z-10 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-[13px] text-[#A3A6AF]">
              <FutureClubLogo size={32} showWordmark={false} />
              <div>
                <span className="font-semibold text-white block leading-tight">
                  By @thefutureguyy.ai
                </span>
                <span>Published on {formatReadableDate(post.publishedAt)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {post.instagramReelUrl && (
                <a
                  href={post.instagramReelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackExternalVisit(post.instagramReelUrl, `${post.title} Reel`)}
                  className="fc-btn bg-white text-[#111318] hover:bg-[#E6ECFF]"
                >
                  <Instagram className="w-4 h-4 text-[#2B59FF]" aria-hidden="true" />
                  <span>Watch on Instagram</span>
                </a>
              )}

              {faqs.length > 0 && (
                <a
                  href="#docker-interview-questions"
                  className="fc-btn bg-transparent border border-[#3A3D46] text-white hover:bg-white/10"
                >
                  <HelpCircle className="w-4 h-4 text-[#9DB7FF]" aria-hidden="true" />
                  <span>Jump to {faqs.length} questions</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyLink}
                className="fc-btn bg-transparent border border-[#3A3D46] text-white hover:bg-white/10"
                aria-label="Copy article link"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A3A6AF]" aria-hidden="true" />
                    <span>Share Post</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Right Episode Switcher Card */}
        <aside
          aria-label="Series episodes switcher"
          className="flex-1 min-w-0 lg:max-w-[380px] bg-white dark:bg-[#111318] rounded-[28px] p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[16px] font-semibold text-[#111318] dark:text-[#F4F5F8]">
                All episodes
              </h2>
              <span className="text-[12.5px] font-semibold text-[#2B59FF] dark:text-[#9DB7FF]">
                Series progress · {currentEpIndex + 1}/{seriesEpisodes.length}
              </span>
            </div>

            {/* Progress Track */}
            <div className="h-2 w-full rounded-full bg-[#F4F5F8] dark:bg-[#181B22] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2B59FF] transition-[width] duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Episodes List */}
            <div className="flex flex-col gap-2 pt-1 max-h-[340px] overflow-y-auto scrollbar-none">
              {seriesEpisodes.map((ep) => {
                const isCurrent = ep.slug === post.slug;
                return (
                  <Link
                    key={ep.id}
                    to={`/series/${ep.seriesSlug}/${ep.slug}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex items-start gap-3 p-3 rounded-[16px] transition-colors ${
                      isCurrent
                        ? 'bg-[#E6ECFF] dark:bg-[#182348] text-[#111318] dark:text-[#F4F5F8]'
                        : 'bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-[#E6E8EE] dark:hover:bg-[#22252F]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-[10px] text-[12.5px] font-semibold flex items-center justify-center flex-shrink-0 ${
                        isCurrent
                          ? 'bg-[#2B59FF] text-white'
                          : 'bg-white dark:bg-[#111318] text-[#62666F] dark:text-[#A3A6AF]'
                      }`}
                    >
                      {ep.episodeNumber}
                    </span>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2 text-[11.5px]">
                        <span
                          className={`font-semibold ${
                            isCurrent
                              ? 'text-[#1F3FC2] dark:text-[#9DB7FF]'
                              : 'text-[#62666F] dark:text-[#A3A6AF]'
                          }`}
                        >
                          Episode {ep.episodeNumber}
                        </span>
                        <span className="text-[#8A8E98] dark:text-[#7C808A]">{ep.readTime}</span>
                      </div>
                      <p className="text-[13px] font-semibold leading-snug line-clamp-2">
                        {ep.title}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <Link
            to={`/series/${post.seriesSlug}`}
            className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] hover:bg-[#E6ECFF] dark:hover:bg-[#182348] text-[13px] font-semibold text-[#111318] dark:text-[#F4F5F8] transition-colors"
          >
            <span>View full series track</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
          </Link>
        </aside>
      </div>

      {/* Body Two-Column Split */}
      <div className="flex flex-col lg:flex-row gap-4 pt-2 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="w-full lg:w-[320px] flex-shrink-0 flex flex-col gap-4 lg:sticky lg:top-24">
          {/* In this episode Chapter Jump Card */}
          <nav
            aria-label="In this episode"
            className="bg-white dark:bg-[#111318] rounded-[24px] p-3 space-y-1"
          >
            <div className="px-3 py-2 text-[13px] font-semibold text-[#111318] dark:text-[#F4F5F8]">
              In this episode
            </div>
            <ul className="space-y-1">
              {chapterItems.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveSectionId(item.id)}
                      className={`flex items-start gap-2.5 px-3 py-2.5 rounded-[16px] text-[13px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                          : 'text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                      }`}
                    >
                      <code
                        className={`font-mono text-[12px] mt-0.5 flex-shrink-0 ${
                          isActive
                            ? 'text-[#9DB7FF] dark:text-white/85'
                            : 'text-[#8A8E98] dark:text-[#7C808A]'
                        }`}
                      >
                        {item.indexLabel}
                      </code>
                      <span className="line-clamp-2 leading-snug">{item.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Embedded Reel Card */}
          <div className="rounded-[24px] overflow-hidden bg-white dark:bg-[#111318]">
            <InstagramReelEmbed
              reelUrl={post.instagramReelUrl}
              reelId={post.instagramReelId}
              thumbnailUrl={post.reelThumbnail}
              postType={post.postType}
              title={`${post.title} Video Reel`}
            />
          </div>

          {/* Key Breakthrough Takeaways Signal Blue Card */}
          {post.keyHighlights && post.keyHighlights.length > 0 && (
            <div
              data-ui="highlights-box"
              className="rounded-[24px] bg-[#2B59FF] p-6 text-white space-y-4"
            >
              <h3 className="text-[16px] font-semibold flex items-center gap-2">
                <BookmarkCheck className="w-4 h-4 text-[#E6ECFF] flex-shrink-0" aria-hidden="true" />
                <span>Key Breakthrough Takeaways</span>
              </h3>
              <ul className="space-y-3 text-[13.5px] text-white/95">
                {post.keyHighlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0"
                    />
                    <span className="leading-relaxed">{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Original Research Sources Card */}
          {post.references && post.references.length > 0 && (
            <div
              data-ui="references-box"
              className="rounded-[24px] bg-white dark:bg-[#111318] p-5 space-y-3"
            >
              <h3 className="text-[15.5px] font-semibold text-[#111318] dark:text-[#F4F5F8] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
                <span>Original Research Sources</span>
              </h3>
              <p className="text-[13px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
                Deep dive into the original experiments, paper logs, and analysis:
              </p>
              <div className="space-y-2 pt-1">
                {post.references.map((ref, idx) => (
                  <a
                    key={idx}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackExternalVisit(ref.url, ref.title)}
                    className="group block p-3.5 rounded-[16px] bg-[#F4F5F8] dark:bg-[#181B22] hover:bg-[#E6ECFF] dark:hover:bg-[#182348] transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#2B59FF] dark:text-[#9DB7FF] mb-1">
                      <span>{ref.source}</span>
                      <ExternalLink
                        className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[13px] text-[#111318] dark:text-[#F4F5F8] font-semibold leading-snug">
                      {ref.title}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Right Article Column */}
        <article className="flex-1 min-w-0 w-full flex flex-col gap-4">
          {/* Quick 2-Minute Takeaway Card */}
          {post.quickTakeaway && (
            <div
              data-ui="quick-takeaway-banner"
              className="bg-[#E6ECFF] dark:bg-[#182348] rounded-[28px] p-7 space-y-3.5"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B59FF] text-white text-[12.5px] font-semibold">
                <Zap className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                <span>2 Minute me Samjo (Quick Takeaway)</span>
              </div>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#111318] dark:text-[#F4F5F8] leading-relaxed font-medium">
                {post.quickTakeaway}
              </p>
            </div>
          )}

          {/* Blog Narrative Sections */}
          {post.sections.map((section, idx) => (
            <section
              key={section.id}
              id={section.id}
              data-ui="blog-section"
              className="scroll-mt-24 bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 space-y-5"
            >
              <div>
                <span className="fc-pill bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
                  Chapter {idx + 1}
                </span>
              </div>

              <h2 className="text-[26px] sm:text-[28px] font-semibold text-[#111318] dark:text-[#F4F5F8] leading-[1.2] tracking-[-0.025em]">
                {section.title}
              </h2>

              <div className="text-[17px] text-[#3A3D46] dark:text-[#D4D6DC] leading-[1.7] whitespace-pre-wrap font-sans">
                {section.content}
              </div>

              {/* Optional Callout Quote */}
              {section.callout && (
                <div
                  data-ui="section-callout"
                  className="bg-[#F4F5F8] dark:bg-[#181B22] border-l-4 border-[#2B59FF] rounded-r-[16px] p-4 sm:p-5 text-[15px] italic text-[#111318] dark:text-[#F4F5F8] leading-relaxed"
                >
                  {section.callout}
                </div>
              )}

              {/* Optional Code Terminal */}
              {section.codeSnippet && (
                <CodeBlockTerminal code={section.codeSnippet} />
              )}

              {/* Optional Key Section Takeaway */}
              {section.takeaway && (
                <div className="flex items-start gap-3 p-4 rounded-[18px] bg-[#DCFCE7]/80 dark:bg-emerald-950/50 text-[#166534] dark:text-emerald-300 text-[14px] leading-relaxed font-medium">
                  <Sparkles
                    className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{section.takeaway}</span>
                </div>
              )}
            </section>
          ))}

          {/* Interactive FAQ & Interview Questions Accordion */}
          {faqs.length > 0 && (
            <SeriesFaqAccordion
              faqs={faqs}
              episodeNumber={post.episodeNumber}
              isDockerMasterclass={post.slug === 'docker-containers-devops-masterclass-explained'}
            />
          )}

          {/* Prev / Next Episode Navigation Cards */}
          <nav
            aria-label="Episode navigation"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {prevEpisode ? (
              <Link
                to={`/series/${prevEpisode.seriesSlug}/${prevEpisode.slug}`}
                className="group fc-lift bg-white dark:bg-[#111318] rounded-[24px] p-6 flex flex-col justify-between gap-3"
              >
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#62666F] dark:text-[#A3A6AF]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous · Episode {prevEpisode.episodeNumber}</span>
                </span>
                <p className="text-[16px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors leading-snug line-clamp-2">
                  {prevEpisode.title}
                </p>
              </Link>
            ) : (
              <Link
                to={`/series/${post.seriesSlug}`}
                className="group fc-lift bg-white dark:bg-[#111318] rounded-[24px] p-6 flex flex-col justify-between gap-3"
              >
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#62666F] dark:text-[#A3A6AF]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Series Overview</span>
                </span>
                <p className="text-[16px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors leading-snug">
                  View all episodes in {post.seriesTitle}
                </p>
              </Link>
            )}

            {nextEpisode ? (
              <Link
                to={`/series/${nextEpisode.seriesSlug}/${nextEpisode.slug}`}
                className="group fc-lift bg-[#111318] text-white rounded-[24px] p-6 flex flex-col justify-between gap-3"
              >
                <span className="inline-flex items-center justify-between text-[12.5px] font-semibold text-[#9DB7FF]">
                  <span>Next · Episode {nextEpisode.episodeNumber}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                <p className="text-[16px] font-semibold text-white leading-snug line-clamp-2">
                  {nextEpisode.title}
                </p>
              </Link>
            ) : (
              <Link
                to="/series"
                className="group fc-lift bg-[#111318] text-white rounded-[24px] p-6 flex flex-col justify-between gap-3"
              >
                <span className="inline-flex items-center justify-between text-[12.5px] font-semibold text-[#9DB7FF]">
                  <span>Explore Series Directory</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                <p className="text-[16px] font-semibold text-white leading-snug">
                  Browse all original engineering &amp; AI series
                </p>
              </Link>
            )}
          </nav>

          {/* Discussion CTA Card */}
          <div
            data-ui="social-cta-box"
            className="rounded-[28px] bg-white dark:bg-[#111318] p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div className="space-y-1.5">
              <h3 className="text-[18px] font-semibold text-[#111318] dark:text-[#F4F5F8]">
                Enjoyed Episode {post.episodeNumber} of {post.seriesTitle}?
              </h3>
              <p className="text-[14px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
                Join the conversation on Instagram and drop your quiz answer or questions on @thefutureguyy.ai!
              </p>
            </div>

            <a
              href="https://www.instagram.com/thefutureguyy.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="fc-btn bg-[#2B59FF] hover:bg-[#1F3FC2] text-white flex-shrink-0"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Discuss on @thefutureguyy.ai</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
