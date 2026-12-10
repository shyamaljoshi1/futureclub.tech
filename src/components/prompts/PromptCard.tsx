import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PromptAdapter } from '@/lib/data';
import { CopyPromptButton } from './CopyPromptButton';
import {
  formatCategoryLabel,
  getInitials,
  getSwatchForKey,
} from '@/lib/design';

interface PromptCardProps {
  prompt: PromptAdapter;
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt }) => {
  const [imageError, setImageError] = useState(false);
  const hasPromptText = Boolean(prompt.prompt && prompt.prompt.trim());
  const swatch = getSwatchForKey(prompt.slug);

  return (
    <article
      data-ui="prompt-card"
      className="fc-lift group bg-white dark:bg-[#111318] rounded-[24px] border border-transparent dark:border-[#252832] p-2.5 flex flex-col justify-between h-full"
    >
      {/* Top Preview Box */}
      <Link
        to={`/prompts/${prompt.slug}`}
        aria-label={`View prompt: ${prompt.title}`}
        className={`relative block h-[126px] rounded-[16px] overflow-hidden ${
          hasPromptText
            ? 'bg-[#F4F5F8] dark:bg-[#181B22] p-4'
            : `grid place-items-center ${swatch.bgClass}`
        }`}
      >
        {hasPromptText ? (
          <code className="block font-mono text-[12.5px] leading-[1.65] text-[#3A3D46] dark:text-[#D4D6DC] line-clamp-4 whitespace-pre-line break-words">
            {prompt.prompt.trim()}
          </code>
        ) : prompt.reelThumbnail && !imageError ? (
          <img
            src={prompt.reelThumbnail}
            alt={prompt.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`text-[36px] font-bold tracking-[-0.04em] leading-none select-none ${swatch.fgClass}`}
          >
            {getInitials(prompt.toolName)}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="px-2 pt-3.5 pb-2 flex flex-col gap-2.5 flex-1">
        {/* Pill Row */}
        <div className="flex items-center flex-wrap gap-1.5">
          <span
            title={prompt.platform}
            className="inline-flex items-center h-[26px] px-2.5 rounded-full text-[12.5px] font-semibold bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF] max-w-[200px] truncate"
          >
            {prompt.platform}
          </span>
          <span className="inline-flex items-center h-[26px] px-2.5 rounded-full text-[12.5px] font-semibold capitalize bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC]">
            {formatCategoryLabel(prompt.category)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors line-clamp-2">
          <Link to={`/prompts/${prompt.slug}`}>{prompt.title}</Link>
        </h3>

        {/* Description */}
        <p className="text-[13.5px] text-[#62666F] dark:text-[#A3A6AF] line-clamp-2 leading-[1.45] flex-1">
          {prompt.description}
        </p>

        {/* Dual Action Row */}
        <div className="flex items-center gap-2 pt-1">
          {hasPromptText ? (
            <CopyPromptButton
              promptText={prompt.prompt}
              promptSlug={prompt.slug}
              promptTitle={prompt.title}
              label="Copy prompt"
              className="flex-1 h-[42px] text-[14px]"
            />
          ) : (
            <Link
              to={`/prompts/${prompt.slug}`}
              className="flex-1 h-[42px] px-4 rounded-full bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318] text-[14px] font-semibold inline-flex items-center justify-center hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              View prompt
            </Link>
          )}

          <Link
            to={`/prompts/${prompt.slug}`}
            className="h-[42px] px-4 rounded-full bg-white dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[14px] font-semibold text-[#111318] dark:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#22252F] inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
          >
            <span>Open</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
