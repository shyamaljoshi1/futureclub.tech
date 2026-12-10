import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Clock, ArrowRight, Instagram } from 'lucide-react';
import type { SeriesPost } from '@/types/content';
import { formatReadableDate } from '@/lib/design';

interface SeriesCardProps {
  post: SeriesPost;
  featured?: boolean;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({ post }) => {
  const [imageError, setImageError] = useState(false);
  const postUrl = `/series/${post.seriesSlug}/${post.slug}`;
  const thumbnail = post.coverImage || post.reelThumbnail;

  return (
    <article
      data-ui="series-card"
      className="group fc-lift bg-white dark:bg-[#111318] rounded-[24px] p-2.5 flex flex-col justify-between h-full"
    >
      <div className="flex flex-col flex-1">
        {/* Top Visual Thumbnail Box */}
        <Link
          to={postUrl}
          className="relative block aspect-[16/9] w-full rounded-[16px] overflow-hidden bg-[#111318]"
        >
          {thumbnail && !imageError ? (
            <img
              src={thumbnail}
              alt={post.title}
              loading="lazy"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center px-4 text-center text-white font-semibold text-sm">
              {post.seriesTitle} · Ep {post.episodeNumber}
            </div>
          )}

          {/* Top-left Signal Blue Pill */}
          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2B59FF] text-white text-[11.5px] font-semibold max-w-[calc(100%-6.5rem)]">
            <PlayCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">
              {post.seriesTitle} · Ep {post.episodeNumber}
            </span>
          </div>

          {/* Top-right Dark Pill */}
          <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111318]/90 text-white text-[11.5px] font-medium">
            <Clock className="w-3 h-3 text-[#9DB7FF]" aria-hidden="true" />
            <span>{post.readTime}</span>
          </div>
        </Link>

        {/* Card Body */}
        <div className="px-2 pt-3.5 pb-2 space-y-2 flex-1">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-semibold text-[#2B59FF] dark:text-[#9DB7FF] truncate">
              {post.category}
            </span>
            <span className="text-[#8A8E98] dark:text-[#7C808A] flex-shrink-0">
              {formatReadableDate(post.publishedAt)}
            </span>
          </div>

          <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors">
            <Link to={postUrl}>{post.title}</Link>
          </h3>

          <p className="line-clamp-2 text-[14px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
            {post.description}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        data-ui="series-card-footer"
        className="px-2 pt-2 pb-1 flex items-center justify-between text-[13.5px] font-semibold"
      >
        <span className="text-[#62666F] dark:text-[#A3A6AF] font-medium inline-flex items-center gap-1.5 text-[12.5px]">
          <Instagram className="w-3.5 h-3.5 text-[#8A8E98] dark:text-[#7C808A]" aria-hidden="true" />
          <span>Reel + Blog</span>
        </span>

        <Link
          to={postUrl}
          className="inline-flex items-center gap-2 text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors"
        >
          <span>Watch &amp; Read</span>
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] group-hover:bg-[#2B59FF] group-hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </article>
  );
};
