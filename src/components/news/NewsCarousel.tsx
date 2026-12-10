import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { NewsItem } from '@/types/content';

interface NewsCarouselProps {
  newsItems: NewsItem[];
  autoPlayInterval?: number; // milliseconds, default 5500
}

export const NewsCarousel: React.FC<NewsCarouselProps> = ({
  newsItems,
  autoPlayInterval = 5500,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  // High-performance progress tracking without React re-renders
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef<number>(0);
  const lastTimeRef = useRef<number | null>(null);
  const animFrameId = useRef<number | null>(null);

  const total = newsItems.length;

  const resetProgress = useCallback(() => {
    elapsedRef.current = 0;
    if (progressFillRef.current) {
      progressFillRef.current.style.width = '0%';
    }
  }, []);

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    resetProgress();
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total, resetProgress]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    resetProgress();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total, resetProgress]);

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    resetProgress();
    setCurrentIndex(index);
  };

  // Auto-advance & progress bar animation loop
  useEffect(() => {
    if (total <= 1) return;

    let isActive = true;

    const animate = (time: number) => {
      if (!isActive) return;

      if (lastTimeRef.current !== null) {
        // Clamp delta to prevent jumps when tab is backgrounded
        const delta = Math.min(time - lastTimeRef.current, 100);

        if (isPlaying && !isHovered) {
          elapsedRef.current += delta;
          const pct = Math.min((elapsedRef.current / autoPlayInterval) * 100, 100);

          if (progressFillRef.current) {
            progressFillRef.current.style.width = `${pct}%`;
          }

          if (elapsedRef.current >= autoPlayInterval) {
            resetProgress();
            nextSlide();
          }
        }
      }

      lastTimeRef.current = time;
      animFrameId.current = requestAnimationFrame(animate);
    };

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      isActive = false;
      if (animFrameId.current !== null) {
        cancelAnimationFrame(animFrameId.current);
      }
      lastTimeRef.current = null;
    };
  }, [isPlaying, isHovered, total, autoPlayInterval, nextSlide, resetProgress]);

  if (!newsItems || newsItems.length === 0) {
    return null;
  }

  const current = newsItems[currentIndex];
  const hasCoverImage = Boolean(current.coverImage) && !failedImages[current.slug];

  const formatPublishDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - date.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        return 'Today';
      } else if (diffDays === 1) {
        return 'Yesterday';
      } else if (diffDays < 7) {
        return `${diffDays} days ago`;
      }
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      data-ui="news-carousel"
      className="relative flex-1 min-h-[300px] rounded-[28px] bg-[#111318] text-white overflow-hidden flex flex-col justify-between p-7 select-none border border-transparent dark:border-[#252832]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Daily AI News Carousel"
    >
      {/* Subtle blended cover image backdrop behind strong #111318 scrim */}
      {hasCoverImage && (
        <>
          <img
            src={current.coverImage}
            alt=""
            aria-hidden="true"
            loading="eager"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [current.slug]: true }))
            }
            className="absolute inset-0 w-full h-full object-cover opacity-[0.09] blur-[1px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/90 to-[#111318]/75 pointer-events-none"
          />
        </>
      )}

      {/* Iconic Signal Blue ring motif in top-right */}
      <div
        aria-hidden="true"
        className="absolute -right-[60px] -top-[60px] w-[280px] h-[280px] rounded-full border-[40px] border-[#2B59FF] opacity-90 pointer-events-none"
      />

      {/* Top Row: Badge + Compact Controls */}
      <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
        <span className="inline-flex items-center bg-white text-[#111318] h-7 px-3 rounded-full text-[13px] font-semibold">
          Today&apos;s AI News
        </span>

        {total > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevSlide}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              aria-label="Previous news slide"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              aria-label={isPlaying ? 'Pause auto-slide' : 'Resume auto-slide'}
              title={isPlaying ? 'Pause auto-play' : 'Resume auto-play'}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
              aria-label="Next news slide"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Bottom Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          {hasCoverImage && (
            <Link
              to={`/news/${current.slug}`}
              aria-label={`Preview for ${current.title}`}
              className="w-11 h-7 rounded-[8px] overflow-hidden border border-white/20 bg-[#181B22] flex-shrink-0 hidden sm:block"
            >
              <img
                src={current.coverImage}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </Link>
          )}
          <p className="text-[13px] text-[#A3A6AF] truncate">
            {current.category} · {current.readingTime} · {formatPublishDate(current.publishedAt)}
          </p>
        </div>

        <h2 className="text-2xl sm:text-[27px] font-semibold leading-[1.2] tracking-[-0.02em] text-white mb-4 line-clamp-3">
          <Link
            to={`/news/${current.slug}`}
            className="hover:text-[#9DB7FF] transition-colors"
          >
            {current.title}
          </Link>
        </h2>

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <Link
            to={`/news/${current.slug}`}
            className="inline-flex items-center gap-2.5 h-[44px] pl-[18px] pr-2 rounded-full bg-white text-[#111318] font-semibold text-sm hover:bg-[#F4F5F8] transition-colors"
          >
            <span>Read the breakdown</span>
            <span
              aria-hidden="true"
              className="w-[30px] h-[30px] rounded-full bg-[#2B59FF] text-white grid place-items-center flex-shrink-0"
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {total > 1 && (
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="News slide selection"
            >
              {newsItems.map((item, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to news article ${idx + 1} of ${total}`}
                    className={`h-2 rounded-full transition-colors duration-300 relative ${
                      isActive
                        ? 'w-8 bg-white/20 overflow-hidden'
                        : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  >
                    {isActive && (
                      <div
                        ref={progressFillRef}
                        className="absolute inset-y-0 left-0 bg-[#9DB7FF] rounded-full"
                        style={{ width: total <= 1 ? '100%' : '0%' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
