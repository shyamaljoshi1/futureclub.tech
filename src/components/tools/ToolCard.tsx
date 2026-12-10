import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, Layers, TrendingUp } from 'lucide-react';
import type { ToolAdapter } from '@/lib/data';
import { trackToolClick, trackExternalVisit } from '@/lib/analytics';
import {
  getSwatchForKey,
  getInitials,
  formatCategoryLabel,
} from '@/lib/design';

interface ToolCardProps {
  tool: ToolAdapter;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const swatch = getSwatchForKey(tool.slug);
  const isLightTile = swatch.bgClass.includes('#F4F5F8');
  const initials = getInitials(tool.name);
  const externalHref =
    tool.websiteUrl ||
    tool.instagramReelUrl ||
    'https://www.instagram.com/thefutureguyy.ai/';
  const externalLabel = tool.websiteUrl ? 'Official Site' : 'Instagram Post';

  return (
    <article
      data-ui="tool-card"
      className="fc-lift group bg-white dark:bg-[#111318] rounded-[24px] border border-transparent dark:border-[#252832] p-2.5 flex flex-col justify-between h-full"
    >
      {/* Top Visual Monogram Tile */}
      <Link
        to={`/tools/${tool.slug}`}
        onClick={() => trackToolClick(tool.slug, tool.name)}
        aria-label={`${tool.name} — view tool details`}
        className={`relative h-[150px] rounded-[16px] overflow-hidden grid place-items-center ${swatch.bgClass}`}
      >
        <span
          aria-hidden="true"
          className={`text-[44px] font-bold tracking-[-0.04em] leading-none select-none transition-transform duration-200 group-hover:scale-105 ${swatch.fgClass}`}
        >
          {initials}
        </span>

        {/* Top-left Pricing Pill */}
        <span
          className={`absolute top-2.5 left-2.5 h-[26px] px-2.5 rounded-full text-[12.5px] font-semibold capitalize inline-flex items-center bg-white text-[#111318] ${
            isLightTile ? 'border border-[#E2E4EA] dark:border-transparent' : ''
          }`}
        >
          {tool.pricing}
        </span>

        {/* Top-right Reel / Carousel & Trending Pills */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
          {tool.trending && (
            <span
              title="Trending"
              aria-label="Trending tool"
              className="h-[26px] w-[26px] rounded-full bg-[#2B59FF] text-white inline-flex items-center justify-center"
            >
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          )}
          <span className="h-[26px] px-2.5 rounded-full text-[12px] font-semibold bg-[#111318]/85 text-white inline-flex items-center gap-1">
            {tool.postType === 'carousel' ? (
              <>
                <Layers className="w-3 h-3" aria-hidden="true" />
                <span>Carousel</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                <span>Reel</span>
              </>
            )}
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="px-2 pt-3.5 pb-2 flex flex-col gap-1 flex-1">
        <span className="text-[13px] text-[#62666F] dark:text-[#A3A6AF] capitalize">
          {formatCategoryLabel(tool.category)}
        </span>

        <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors line-clamp-2">
          <Link
            to={`/tools/${tool.slug}`}
            onClick={() => trackToolClick(tool.slug, tool.name)}
          >
            {tool.name}
          </Link>
        </h3>

        <p className="text-[14px] text-[#62666F] dark:text-[#A3A6AF] leading-[1.45] line-clamp-2 flex-1 mt-0.5">
          {tool.description}
        </p>

        {/* Bottom Action Row */}
        <div className="flex items-center gap-2 mt-3 pt-1">
          <a
            href={externalHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalVisit(externalHref, tool.name)}
            className="flex-1 h-[40px] px-3.5 rounded-full bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318] text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <span>{externalLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <Link
            to={`/tools/${tool.slug}`}
            onClick={() => trackToolClick(tool.slug, tool.name)}
            className="h-[40px] px-4 rounded-full bg-white dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[13.5px] font-semibold text-[#111318] dark:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#22252F] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>{tool.postType === 'carousel' ? 'Carousel' : 'Watch Reel'}</span>
          </Link>
        </div>
      </div>
    </article>
  );
};
