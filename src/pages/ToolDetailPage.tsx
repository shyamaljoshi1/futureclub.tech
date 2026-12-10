import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { getToolBySlug, getRelatedTools, getPromptSections } from '@/lib/data';
import {
  updatePageSeo,
  getBreadcrumbSchema,
  getSoftwareApplicationSchema,
} from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ToolCard } from '@/components/tools/ToolCard';
import { InstagramReelEmbed } from '@/components/common/InstagramReelEmbed';
import { AdSlot } from '@/components/ads/AdSlot';
import { trackExternalVisit } from '@/lib/analytics';
import {
  getSwatchForKey,
  getInitials,
  getPricingPillClasses,
  formatReadableDate,
  formatCategoryLabel,
} from '@/lib/design';

const renderLinks = (text: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, index) => {
    if (/^https?:\/\/[^\s]+$/i.test(part)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2B59FF] dark:text-[#9DB7FF] hover:underline font-semibold inline-flex items-center break-all"
        >
          <span>{part}</span>
          <ExternalLink className="w-3.5 h-3.5 ml-1 flex-shrink-0" aria-hidden="true" />
        </a>
      );
    }
    return part;
  });
};

const InstallationCodeBlock: React.FC<{ header: string; commands: string[] }> = ({
  header,
  commands,
}) => {
  const [copied, setCopied] = useState(false);
  const codeText = commands.join('\n');

  const handleCopyCode = async () => {
    if (!codeText) return;
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy installation command', err);
    }
  };

  return (
    <div className="bg-[#111318] dark:bg-[#1A1D26] rounded-[20px] overflow-hidden">
      <div className="px-5 py-3 bg-white/[0.04] flex items-center justify-between gap-3">
        <span
          className="font-mono text-[13px] text-[#A3A6AF] truncate" // taste-skill-ignore
        >
          {header}
        </span>
        {codeText && (
          <button
            type="button"
            onClick={handleCopyCode}
            aria-label={copied ? 'Command copied to clipboard' : 'Copy command to clipboard'}
            className={`h-7 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors flex-shrink-0 ${
              copied
                ? 'bg-[#16A34A] text-white'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>
      <pre className="p-5 font-mono text-sm text-[#E4E6EB] overflow-x-auto leading-relaxed select-all">
        {codeText}
      </pre>
    </div>
  );
};

const ToolDescriptionRenderer: React.FC<{ text: string }> = ({ text }) => {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);

        // Block 0: Tool headline title (e.g. "Archify – Turn Ideas...")
        if (idx === 0 && lines.length === 1 && lines[0].includes('–')) {
          return (
            <h3
              key={idx}
              className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] pb-0.5"
            >
              {lines[0]}
            </h3>
          );
        }

        // Section: Key Features
        if (lines[0].toLowerCase().startsWith('key features')) {
          const header = lines[0];
          const bullets = lines.slice(1);
          return (
            <div key={idx} className="space-y-3 pt-1">
              <h4 className="text-lg font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
                {header}
              </h4>
              <ul
                className={`grid grid-cols-1 ${
                  bullets.length > 1 ? 'sm:grid-cols-2' : ''
                } gap-3`}
              >
                {bullets.map((bullet, bIdx) => {
                  const cleaned = bullet.replace(/^[•\-\*]\s*/, '');
                  const colonIdx = cleaned.indexOf(':');
                  const hasLabelPrefix =
                    colonIdx > 0 &&
                    colonIdx < 55 &&
                    !cleaned.slice(0, colonIdx).includes('http');

                  return (
                    <li
                      key={bIdx}
                      className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[18px] p-4 flex items-start gap-3"
                    >
                      <span
                        className="w-6 h-6 rounded-full bg-[#E6ECFF] dark:bg-[#182348] flex items-center justify-center flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#2B59FF] dark:bg-[#9DB7FF]" />
                      </span>
                      <span className="flex-1 text-[15px] leading-[1.55] text-[#3A3D46] dark:text-[#D4D6DC]">
                        {hasLabelPrefix ? (
                          <>
                            <span className="font-semibold text-[#111318] dark:text-[#F4F5F8]">
                              {cleaned.slice(0, colonIdx + 1)}
                            </span>
                            {renderLinks(cleaned.slice(colonIdx + 1))}
                          </>
                        ) : (
                          renderLinks(cleaned)
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        }

        // Section: Step-by-Step / How to Use
        if (/^(how to use|step-by-step|quick usage)/i.test(lines[0])) {
          const header = lines[0];
          const steps = lines.slice(1);
          return (
            <div key={idx} className="space-y-2 pt-1">
              <h4 className="text-lg font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
                {header}
              </h4>
              <ol>
                {steps.map((step, sIdx) => {
                  const cleaned = step.replace(/^\d+[\.\)]\s*/, '');
                  return (
                    <li
                      key={sIdx}
                      className="flex items-start gap-3.5 py-3.5 border-b border-[#EEF0F3] dark:border-[#1D2028] last:border-b-0" // taste-skill-ignore
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 select-none ${
                          sIdx === 0
                            ? 'bg-[#2B59FF] text-white'
                            : 'bg-[#111318] text-white dark:bg-[#1A1D26]'
                        }`}
                      >
                        {sIdx + 1}
                      </span>
                      <span className="flex-1 pt-1.5 text-[16px] leading-[1.6] text-[#3A3D46] dark:text-[#D4D6DC]">
                        {renderLinks(cleaned)}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        }

        // Section: Installation
        if (lines[0].toLowerCase().startsWith('installation')) {
          const header = lines[0];
          const commands = lines.slice(1);
          return (
            <div key={idx} className="pt-1">
              <InstallationCodeBlock header={header} commands={commands} />
            </div>
          );
        }

        // Section: Links block
        const isLinksBlock = lines.some((l) =>
          /^(github repository|official\b|tool link|instagram breakdown)/i.test(l)
        );
        if (isLinksBlock) {
          return (
            <div
              key={idx}
              className="bg-[#F4F5F8] dark:bg-[#181B22] rounded-[18px] p-4 sm:p-5 space-y-2.5"
            >
              {lines.map((linkLine, lIdx) => {
                const colonIdx = linkLine.indexOf(':');
                if (colonIdx !== -1) {
                  const label = linkLine.substring(0, colonIdx).trim();
                  const url = linkLine.substring(colonIdx + 1).trim();
                  if (/^https?:\/\//i.test(url)) {
                    return (
                      <div
                        key={lIdx}
                        className="flex flex-wrap items-center gap-2 text-[15px]"
                      >
                        <span className="font-semibold text-[#62666F] dark:text-[#A3A6AF]">
                          {label}:
                        </span>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline inline-flex items-center break-all"
                        >
                          <span>{url}</span>
                          <ExternalLink className="w-3.5 h-3.5 ml-1 flex-shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    );
                  }
                }
                return (
                  <p
                    key={lIdx}
                    className="text-[15.5px] leading-[1.6] text-[#3A3D46] dark:text-[#D4D6DC]"
                  >
                    {renderLinks(linkLine)}
                  </p>
                );
              })}
            </div>
          );
        }

        // Standard narrative paragraph
        return (
          <p
            key={idx}
            className="text-[16.5px] leading-[1.65] text-[#3A3D46] dark:text-[#D4D6DC]"
          >
            {renderLinks(block)}
          </p>
        );
      })}
    </div>
  );
};

export const ToolDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copiedToolUrl, setCopiedToolUrl] = useState(false);
  const [activeSection, setActiveSection] = useState('sec-0');

  const tool = getToolBySlug(slug || '');
  const detailsAdSlot = import.meta.env.VITE_ADSENSE_SLOT_DETAILS;

  useEffect(() => {
    if (!tool) {
      navigate('/tools', { replace: true });
      return;
    }

    updatePageSeo({
      title: tool.seo.title,
      description: tool.seo.description,
      canonical: `/tools/${tool.slug}`,
      jsonLd: [
        getSoftwareApplicationSchema({
          id: tool.id,
          slug: tool.slug,
          name: tool.name,
          description: tool.description,
          longDescription: tool.longDescription,
          category: tool.category,
          pricing: tool.pricing,
          platform: tool.platform,
          websiteUrl: tool.websiteUrl,
          features: tool.features,
          useCases: tool.useCases,
          pros: tool.pros,
          cons: tool.cons,
          featured: tool.featured,
          trending: tool.trending,
          status: tool.status,
          publishedAt: tool.publishedAt,
          seo: tool.seo,
        }),
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'AI Tools', url: '/tools' },
          { name: tool.name, url: `/tools/${tool.slug}` },
        ]),
      ],
    });
  }, [tool, navigate]);

  const toolSections = tool ? getPromptSections(tool, 'Description') : [];

  useEffect(() => {
    setActiveSection('sec-0');
    if (
      typeof window === 'undefined' ||
      typeof document === 'undefined' ||
      !('IntersectionObserver' in window) ||
      !tool
    ) {
      return;
    }

    const sectionIds = [
      ...(toolSections.length > 0
        ? toolSections.map((_, idx) => `sec-${idx}`)
        : ['sec-0']),
      'cta-box',
    ];

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tool?.slug, toolSections.length]);

  if (!tool) return null;

  const relatedTools = getRelatedTools(tool, 3);
  const primaryToolUrl = tool.websiteUrl || tool.instagramReelUrl || '';
  const swatch = getSwatchForKey(tool.slug);

  const tocItems = [
    ...(toolSections.length > 0
      ? toolSections.map((section, idx) => ({
          id: `sec-${idx}`,
          label: section.title || `Section ${idx + 1}`,
        }))
      : [{ id: 'sec-0', label: tool.name }]),
    { id: 'cta-box', label: `Explore ${tool.name}` },
  ];

  const handleCopyToolLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!primaryToolUrl) return;
    try {
      await navigator.clipboard.writeText(primaryToolUrl);
      setCopiedToolUrl(true);
      setTimeout(() => setCopiedToolUrl(false), 2000);
    } catch (err) {
      console.error('Failed to copy tool link', err);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs
        className="!mb-2"
        items={[
          { label: 'AI Tools', href: '/tools' },
          { label: tool.name, href: `/tools/${tool.slug}` },
        ]}
      />

      {/* Top Bento Split */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left White Bento Card */}
        <div
          data-ui="tool-header"
          className="flex-[1.6] min-w-0 bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-11 flex flex-col gap-5"
        >
          {/* Pills row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC] capitalize">
              {formatCategoryLabel(tool.category)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold capitalize ${getPricingPillClasses(
                tool.pricing
              )}`}
            >
              {tool.pricing}
            </span>
            {tool.trending && (
              <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
                <span aria-hidden="true">↗</span>
                <span>Trending reel</span>
              </span>
            )}
            {tool.featured && (
              <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[13px] font-semibold bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318]">
                <span aria-hidden="true">&#9733;</span>
                <span>Featured</span>
              </span>
            )}
          </div>

          {/* Title row */}
          <div className="flex items-center gap-5">
            <div
              className={`w-[84px] h-[84px] flex-shrink-0 rounded-[22px] flex items-center justify-center text-[30px] font-bold tracking-[-0.02em] select-none ${swatch.bgClass} ${swatch.fgClass}`}
              aria-hidden="true"
            >
              {getInitials(tool.name)}
            </div>
            <h1 className="text-3xl sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#111318] dark:text-[#F4F5F8] min-w-0 break-words">
              {tool.name}
            </h1>
          </div>

          {/* Description */}
          <p className="text-lg leading-[1.6] text-[#62666F] dark:text-[#A3A6AF] max-w-[66ch]">
            {tool.description}
          </p>

          {/* Action pill buttons row */}
          <div className="flex flex-wrap items-center gap-2.5 mt-auto pt-1">
            {tool.websiteUrl ? (
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalVisit(tool.websiteUrl, tool.name)}
                className="h-[46px] px-6 rounded-full bg-[#2B59FF] hover:bg-[#1F3FC2] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Visit Official Website</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <a
                href={tool.instagramReelUrl || 'https://www.instagram.com/thefutureguyy.ai/'}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[46px] px-6 rounded-full bg-[#2B59FF] hover:bg-[#1F3FC2] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>View on Instagram</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {primaryToolUrl && (
              <button
                type="button"
                onClick={handleCopyToolLink}
                aria-label="Copy direct tool link"
                className="h-[46px] px-6 rounded-full bg-white dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] hover:bg-[#F4F5F8] dark:hover:bg-[#22252F] text-[#111318] dark:text-[#F4F5F8] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                {copiedToolUrl ? (
                  <>
                    <Check className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#62666F] dark:text-[#A3A6AF]" aria-hidden="true" />
                    <span>Copy Tool Link</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Right 2x2 Bento Stat Grid */}
        <div className="flex-1 min-w-0 grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-[#111318] rounded-[22px] p-5 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-[#8A8E98] dark:text-[#7C808A]">
              Pricing Model
            </span>
            <span className="text-2xl font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] capitalize">
              {tool.pricing}
            </span>
          </div>

          <div className="bg-white dark:bg-[#111318] rounded-[22px] p-5 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-[#8A8E98] dark:text-[#7C808A]">
              Category
            </span>
            <span className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] capitalize">
              {formatCategoryLabel(tool.category)}
            </span>
          </div>

          <div className="bg-[#111318] dark:bg-[#1A1D26] rounded-[22px] p-5 text-white flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-[#8A8E98]">
              Instagram Reel
            </span>
            {tool.instagramReelUrl ? (
              <a
                href={tool.instagramReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white hover:text-[#9DB7FF] transition-colors inline-flex items-center gap-1.5"
              >
                <span>Watch Reel</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#8A8E98]">
                Coming Soon
              </span>
            )}
          </div>

          <div className="bg-white dark:bg-[#111318] rounded-[22px] p-5 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-[#8A8E98] dark:text-[#7C808A]">
              Published
            </span>
            <span className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
              {formatReadableDate(tool.publishedAt)}
            </span>
          </div>

          <div className="col-span-2 bg-[#2B59FF] text-white rounded-[22px] p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-[12px] bg-white/15 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-white/75 block">
                Access & Pricing Highlight
              </span>
              <p className="text-[15px] font-semibold leading-snug text-white">
                {tool.pricingDetails || 'Verified tool & prompt workflow breakdown by @thefutureguyy.ai'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Body Two-Column Layout */}
      <div className="flex flex-col lg:flex-row gap-4 pt-4 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="w-full lg:w-[360px] flex-shrink-0 flex flex-col gap-4 lg:sticky lg:top-24">
          <InstagramReelEmbed
            reelUrl={tool.instagramReelUrl}
            reelId={tool.instagramReelId}
            thumbnailUrl={tool.reelThumbnail}
            postType={tool.postType}
            title={`${tool.name} Instagram breakdown`}
            className="!rounded-[28px] !bg-white dark:!bg-[#111318]"
          />

          <nav
            aria-label="On this page"
            className="bg-white dark:bg-[#111318] rounded-[28px] p-4"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8A8E98] dark:text-[#7C808A] px-3 pt-1 pb-2.5">
              On this page
            </h2>
            <ul className="space-y-1">
              {tocItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-sm transition-colors ${
                        isActive
                          ? 'bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] font-semibold'
                          : 'text-[#62666F] dark:text-[#A3A6AF] font-medium hover:bg-[#F4F5F8]/70 dark:hover:bg-[#181B22]/70 hover:text-[#111318] dark:hover:text-[#F4F5F8]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors ${
                          isActive ? 'bg-[#2B59FF]' : 'bg-[#D0D3DA] dark:bg-[#3A3D46]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Right Main Content */}
        <div className="flex-1 min-w-0 w-full flex flex-col gap-4">
          {toolSections.length > 0 ? (
            toolSections.map((p, idx) => {
              const textContent = p.content || '';
              return (
                <section
                  key={p.id || idx}
                  id={`sec-${idx}`}
                  data-ui="prompt-box"
                  className="sec bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-9 space-y-5 scroll-mt-24"
                >
                  <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
                    {p.title}
                  </h2>

                  {textContent && <ToolDescriptionRenderer text={textContent} />}

                  {p.instructions && p.instructions.length > 0 && (
                    <div className="space-y-2 pt-3">
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
                        Instructions:
                      </h3>
                      <ol>
                        {p.instructions.map((inst, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 py-3.5 border-b border-[#EEF0F3] dark:border-[#1D2028] last:border-b-0" // taste-skill-ignore
                          >
                            <span
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 select-none ${
                                i === 0
                                  ? 'bg-[#2B59FF] text-white'
                                  : 'bg-[#111318] text-white dark:bg-[#1A1D26]'
                              }`}
                            >
                              {i + 1}
                            </span>
                            <span className="flex-1 pt-1.5 text-[16px] leading-[1.6] text-[#3A3D46] dark:text-[#D4D6DC]">
                              {renderLinks(inst)}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </section>
              );
            })
          ) : (
            <section
              id="sec-0"
              data-ui="prompt-box"
              className="sec bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-9 space-y-4 scroll-mt-24"
            >
              <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
                {tool.name}
              </h2>
              <p className="text-[16.5px] leading-[1.65] text-[#3A3D46] dark:text-[#D4D6DC]">
                {tool.longDescription || tool.description}
              </p>
            </section>
          )}

          {/* Bottom Dark Outbound CTA Card */}
          <div
            id="cta-box"
            className="bg-[#111318] dark:bg-[#1A1D26] text-white rounded-[28px] p-8 flex flex-wrap items-center justify-between gap-5 scroll-mt-24"
          >
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                Ready to explore {tool.name}?
              </h3>
              <p className="text-sm sm:text-[15px] text-[#A3A6AF]">
                Access the official platform to start building and experimenting.
              </p>
            </div>
            {tool.websiteUrl ? (
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalVisit(tool.websiteUrl, tool.name)}
                className="h-[46px] px-6 rounded-full bg-[#2B59FF] hover:bg-[#1F3FC2] text-white text-[15px] font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>Open {tool.name}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <a
                href={tool.instagramReelUrl || 'https://www.instagram.com/thefutureguyy.ai/'}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[46px] px-6 rounded-full bg-[#2B59FF] hover:bg-[#1F3FC2] text-white text-[15px] font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>View on Instagram</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* AdSlot */}
      {detailsAdSlot && <AdSlot slotId={detailsAdSlot} label="Sponsored Tool Alternative" />}

      {/* Related Reels / Tools */}
      {relatedTools.length > 0 && (
        <section className="pt-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]">
              More AI Tool Breakdowns
            </h2>
            <Link
              to="/tools"
              className="text-sm font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>View all tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {relatedTools.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
