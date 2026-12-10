import React, { useState } from 'react';
import { Instagram, Play, Layers } from 'lucide-react';

interface InstagramReelEmbedProps {
  reelUrl: string;
  reelId?: string;
  thumbnailUrl?: string;
  title?: string;
  postType?: 'reel' | 'carousel';
  className?: string;
}

export const InstagramReelEmbed: React.FC<InstagramReelEmbedProps> = ({
  reelUrl,
  reelId,
  thumbnailUrl,
  title = 'Instagram breakdown',
  postType = 'reel',
  className = '',
}) => {
  const [loadIframe, setLoadIframe] = useState(false);

  // Extract Reel / Post ID if not provided directly
  const extractedId =
    reelId ||
    reelUrl.match(/\/reel\/([A-Za-z0-9_-]+)/)?.[1] ||
    reelUrl.match(/\/p\/([A-Za-z0-9_-]+)/)?.[1] ||
    '';

  const embedUrl = extractedId
    ? `https://www.instagram.com/p/${extractedId}/embed/`
    : '';

  const isCarousel = postType === 'carousel';

  return (
    <div
      data-ui="reel-embed-container"
      className={`rounded-[28px] p-3 bg-white dark:bg-[#111318] border border-transparent dark:border-[#252832] transition-colors ${className}`}
    >
      <div className="flex items-center justify-between px-2 pt-1.5 pb-3 text-sm font-semibold">
        <div className="flex items-center gap-2 text-[#111318] dark:text-[#F4F5F8]">
          {isCarousel ? (
            <>
              <Layers className="w-4 h-4 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
              <span>Prompt carousel</span>
            </>
          ) : (
            <>
              <Instagram className="w-4 h-4 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
              <span>Reel breakdown</span>
            </>
          )}
        </div>

        {reelUrl ? (
          <a
            href={reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] text-xs font-semibold h-6 px-2.5 rounded-full inline-flex items-center gap-1 transition-colors"
          >
            <span>Watch</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF] text-xs font-semibold h-6 px-2.5 rounded-full inline-flex items-center">
            Coming soon
          </span>
        )}
      </div>

      <div className="relative w-full aspect-[9/16] max-w-[340px] mx-auto rounded-[18px] overflow-hidden bg-[#E6ECFF] dark:bg-[#182348]">
        {loadIframe && embedUrl ? (
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-full bg-white"
            frameBorder="0"
            scrolling="no"
            allowFullScreen
          />
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-between p-5">
            {thumbnailUrl ? (
              <>
                <img
                  src={thumbnailUrl}
                  alt={title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111318]/75 via-[#111318]/15 to-[#111318]/35"
                />
              </>
            ) : null}

            <div className="relative z-10 w-full flex items-center justify-between gap-2 text-xs">
              <span className="bg-[#111318]/85 backdrop-blur-sm text-white font-medium px-3 py-1 rounded-full">
                @thefutureguyy.ai
              </span>
              {isCarousel && (
                <span className="bg-[#2B59FF] text-white px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1">
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  <span>Carousel</span>
                </span>
              )}
            </div>

            {/* Play / Load Trigger */}
            {embedUrl ? (
              <button
                type="button"
                onClick={() => setLoadIframe(true)}
                aria-label={isCarousel ? 'Load interactive carousel' : 'Play embedded reel'}
                className="relative z-10 w-14 h-14 rounded-full bg-white text-[#2B59FF] shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isCarousel ? (
                  <Layers className="w-6 h-6 text-[#2B59FF]" aria-hidden="true" />
                ) : (
                  <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                )}
              </button>
            ) : null}

            <div className="relative z-10 text-center text-xs font-medium text-white bg-[#111318]/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full">
              {embedUrl
                ? (isCarousel
                    ? 'Click to load interactive Instagram carousel'
                    : 'Click to load interactive Instagram player')
                : 'Instagram breakdown coming soon'}
            </div>
          </div>
        )}
      </div>

      {loadIframe && isCarousel && (
        <div className="px-3 pt-3 pb-1 text-center text-xs text-[#62666F] dark:text-[#A3A6AF]">
          Swipe left or right inside the embed to view all prompt slides
        </div>
      )}
    </div>
  );
};
