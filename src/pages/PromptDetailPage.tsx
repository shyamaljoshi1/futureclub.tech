import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  HelpCircle,
  Wrench,
} from 'lucide-react';
import {
  getPromptBySlug,
  getRelatedPrompts,
  getTools,
  getPromptSections,
  type ParsedPromptSection,
} from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { CopyPromptButton } from '@/components/prompts/CopyPromptButton';
import { PromptCard } from '@/components/prompts/PromptCard';
import { ToolCard } from '@/components/tools/ToolCard';
import { InstagramReelEmbed } from '@/components/common/InstagramReelEmbed';
import { AdSlot } from '@/components/ads/AdSlot';
import { trackExternalVisit } from '@/lib/analytics';
import { formatReadableDate, formatCategoryLabel } from '@/lib/design';

interface PromptSectionCardProps {
  section: ParsedPromptSection;
  index: number;
  promptSlug: string;
  promptTitle: string;
}

const getCollapsedPreview = (text: string, maxLength = 750): string => {
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength);
  const lastBreak = Math.max(slice.lastIndexOf('\n'), slice.lastIndexOf(' '));
  const cleanCut = lastBreak > maxLength * 0.6 ? slice.slice(0, lastBreak) : slice;
  return `${cleanCut.trimEnd()}\n...`;
};

const PromptSectionCard: React.FC<PromptSectionCardProps> = ({
  section,
  index,
  promptSlug,
  promptTitle,
}) => {
  const [expanded, setExpanded] = useState(false);
  const trimmed = section.content.trim();
  const isLong = trimmed.length > 900;
  const subtitle = section.exampleOutput;
  const displayedText = isLong && !expanded ? getCollapsedPreview(section.content) : section.content;

  return (
    <section
      aria-labelledby={`prompt-content-heading-${index}`}
      className="bg-white dark:bg-[#111318] rounded-[28px] p-3"
    >
      <div className="flex items-center justify-between gap-3 p-3 pb-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span
            className={`w-10 h-10 rounded-[12px] flex items-center justify-center text-sm font-bold flex-shrink-0 select-none ${
              index === 0
                ? 'bg-[#2B59FF] text-white'
                : 'bg-[#111318] text-white dark:bg-[#1A1D26]'
            }`}
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <div className="min-w-0">
            <h2
              id={`prompt-content-heading-${index}`}
              className="text-lg font-semibold tracking-[-0.015em] text-[#111318] dark:text-[#F4F5F8] leading-snug"
            >
              {section.title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#62666F] dark:text-[#A3A6AF] mt-0.5 line-clamp-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {trimmed && (
          <CopyPromptButton
            promptText={section.content}
            promptSlug={promptSlug}
            promptTitle={`${promptTitle} - ${section.title}`}
            size="md"
            label="Copy prompt"
            className="!rounded-full !px-4 !h-9 flex-shrink-0"
          />
        )}
      </div>

      <div className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[18px] p-5">
        {trimmed ? (
          <>
            <pre className="font-mono text-[13.5px] leading-[1.75] text-[#2A2D35] dark:text-[#E4E6EB] whitespace-pre-wrap select-all overflow-x-auto">
              {displayedText}
            </pre>
            {isLong && (
              <div className="mt-4 pt-1 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-1.5 h-8 px-4 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] text-xs font-semibold text-[#111318] dark:text-[#F4F5F8] hover:border-[#2B59FF] hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] transition-colors"
                >
                  {expanded ? 'Show less ↑' : 'Show full prompt ↓'}
                </button>
                <span className="text-xs font-medium text-[#8A8E98] dark:text-[#7C808A]">
                  {trimmed.length.toLocaleString()} chars
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="text-sm text-[#8A8E98] dark:text-[#7C808A] italic leading-relaxed">
            Prompt text will be added soon. Watch the embedded Instagram reel breakdown on the left or check @thefutureguyy.ai on Instagram!
          </div>
        )}
      </div>
    </section>
  );
};

export const PromptDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const prompt = getPromptBySlug(slug || '');
  const detailsAdSlot = import.meta.env.VITE_ADSENSE_SLOT_DETAILS;

  useEffect(() => {
    if (!prompt) {
      navigate('/prompts', { replace: true });
      return;
    }

    updatePageSeo({
      title: prompt.seo.title,
      description: prompt.seo.description,
      canonical: `/prompts/${prompt.slug}`,
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Prompts', url: '/prompts' },
        { name: prompt.title, url: `/prompts/${prompt.slug}` },
      ]),
    });
  }, [prompt, navigate]);

  if (!prompt) return null;

  const relatedPrompts = getRelatedPrompts(prompt, 2);
  const relatedTools = getTools().filter((t) => t.slug === prompt.slug);

  const promptSections = getPromptSections(prompt, 'Copy-Paste Prompt Template');
  const allPromptText = promptSections
    .map((s) => s.content.trim())
    .filter(Boolean)
    .join('\n\n');
  const wordCount = (allPromptText || prompt.prompt).trim().split(/\s+/).filter(Boolean).length;
  const estimatedTokens = Math.round(wordCount * 1.35);
  const copyAllPayload = allPromptText || prompt.prompt;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        className="!mb-2"
        items={[
          { label: 'Prompts', href: '/prompts' },
          { label: prompt.title, href: `/prompts/${prompt.slug}` },
        ]}
      />

      {/* Top White Bento Header */}
      <div
        data-ui="prompt-header"
        className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-11 flex flex-col lg:flex-row gap-8 items-start lg:items-end"
      >
        <div className="flex-[1.6] min-w-0 w-full flex flex-col gap-4">
          {/* Pills row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF] capitalize">
              {prompt.platform}
            </span>
            <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold bg-[#F4F5F8] text-[#3A3D46] dark:bg-[#181B22] dark:text-[#D4D6DC] capitalize">
              {formatCategoryLabel(prompt.category)}
            </span>
            {prompt.featured && (
              <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318]">
                <span aria-hidden="true">&#9733;</span>
                <span>Featured Reel</span>
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-[50px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#111318] dark:text-[#F4F5F8]">
            {prompt.title}
          </h1>

          {/* Description */}
          <p className="text-lg leading-[1.6] text-[#62666F] dark:text-[#A3A6AF] max-w-[62ch]">
            {prompt.description}
          </p>

          {/* Action pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {prompt.toolUrl && (
              <a
                href={prompt.toolUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalVisit(prompt.toolUrl, prompt.toolName)}
                className="h-[46px] px-6 rounded-full bg-[#2B59FF] hover:bg-[#1F3FC2] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Open {prompt.toolName}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {copyAllPayload.trim() && (
              <CopyPromptButton
                promptText={copyAllPayload}
                promptSlug={prompt.slug}
                promptTitle={prompt.title}
                size="lg"
                label={promptSections.length > 1 ? 'Copy all prompts' : 'Copy prompt'}
                className="!rounded-full !h-[46px] !px-6 !text-[15px]"
              />
            )}
          </div>
        </div>

        {/* Right 2x2 Stat Grid */}
        <div className="w-full lg:w-[340px] flex-shrink-0 grid grid-cols-2 gap-2.5">
          <div className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[20px] p-4 flex flex-col justify-between gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#8A8E98] dark:text-[#7C808A]">
              Length
            </span>
            <span className="text-lg font-semibold text-[#111318] dark:text-[#F4F5F8]">
              ~{wordCount} words
            </span>
          </div>

          <div className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[20px] p-4 flex flex-col justify-between gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#8A8E98] dark:text-[#7C808A]">
              Token Estimate
            </span>
            <span className="text-lg font-semibold text-[#111318] dark:text-[#F4F5F8]">
              ~{estimatedTokens}
            </span>
          </div>

          <div className="bg-[#111318] dark:bg-[#1A1D26] text-white rounded-[20px] p-4 flex flex-col justify-between gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#8A8E98]">
              Recommended Tool
            </span>
            <span className="text-base font-semibold text-white leading-snug line-clamp-2">
              {prompt.toolName}
            </span>
          </div>

          <div className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[20px] p-4 flex flex-col justify-between gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#8A8E98] dark:text-[#7C808A]">
              Published
            </span>
            <span className="text-base font-semibold text-[#111318] dark:text-[#F4F5F8]">
              {formatReadableDate(prompt.publishedAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Body Two-Column Layout */}
      <div className="flex flex-col lg:flex-row gap-4 pt-4 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="w-full lg:w-[360px] flex-shrink-0 flex flex-col gap-4 lg:sticky lg:top-24">
          <InstagramReelEmbed
            reelUrl={prompt.instagramReelUrl}
            thumbnailUrl={prompt.reelThumbnail}
            postType={prompt.postType || 'carousel'}
            title={`${prompt.title} Instagram Prompt Carousel`}
            className="!rounded-[28px] !bg-white dark:!bg-[#111318]"
          />

          {prompt.instructions && prompt.instructions.length > 0 && (
            <section className="bg-[#111318] dark:bg-[#1A1D26] rounded-[28px] p-7 text-white space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-[10px] bg-[#2B59FF]/20 text-[#9DB7FF] flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-white">
                  How to Run This Prompt
                </h2>
              </div>

              <ol className="space-y-3.5 text-[14.5px] leading-relaxed text-[#D4D6DC]">
                {prompt.instructions.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-[26px] h-[26px] rounded-full bg-[#2B59FF] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 select-none">
                      {idx + 1}
                    </span>
                    <span className="flex-1">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </aside>

        {/* Right Prompt Cards */}
        <div className="flex-1 min-w-0 w-full flex flex-col gap-4">
          {promptSections.map((section, idx) => (
            <PromptSectionCard
              key={section.id || idx}
              section={section}
              index={idx}
              promptSlug={prompt.slug}
              promptTitle={prompt.title}
            />
          ))}
        </div>
      </div>

      {/* AdSlot */}
      {detailsAdSlot && <AdSlot slotId={detailsAdSlot} label="Sponsored Tool Recommendations" />}

      {/* Related AI Tool */}
      {relatedTools.length > 0 && (
        <section className="pt-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8] flex items-center gap-2.5">
              <Wrench className="w-5 h-5 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
              <span>Official Tool for this Prompt</span>
            </h2>
            <Link
              to="/tools"
              className="text-sm font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Explore all tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedTools.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </section>
      )}

      {/* Related Prompts */}
      {relatedPrompts.length > 0 && (
        <section className="pt-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]">
              More Prompts from Recent Reels
            </h2>
            <Link
              to="/prompts"
              className="text-sm font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>All Prompts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedPrompts.map((p) => (
              <PromptCard key={p.id} prompt={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
