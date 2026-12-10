import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { getSiteConfig } from '@/lib/data';

export const InstagramCTA: React.FC = () => {
  const site = getSiteConfig();

  return (
    <section data-ui="instagram-cta" aria-labelledby="instagram-cta-title" className="my-12">
      <div className="relative overflow-hidden bg-[#111318] dark:bg-[#111318] border border-transparent dark:border-[#252832] text-white rounded-[28px] p-7 sm:p-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Decorative Signal Blue Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 sm:-right-16 sm:-bottom-28 w-72 h-72 sm:w-80 sm:h-80 rounded-full border-[44px] border-[#2B59FF] opacity-90"
        />

        <div className="relative z-10 max-w-xl space-y-3.5">
          <div className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-[#2B59FF] text-white text-xs font-semibold">
            <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Instagram channel</span>
          </div>
          <h2
            id="instagram-cta-title"
            className="text-2xl sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.12] text-white"
          >
            Follow our daily tool reviews on Instagram
          </h2>
          <p className="text-sm sm:text-base text-[#A3A6AF] leading-relaxed">
            Follow <strong className="text-white font-semibold">{site.instagramHandle}</strong> for short video workflows, prompt breakdowns, and tool comparisons.
          </p>
        </div>

        <div className="relative z-10 flex-shrink-0 w-full sm:w-auto">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#111318] rounded-full h-[46px] px-6 text-sm font-semibold hover:bg-[#F4F5F8] transition-colors shadow-sm whitespace-nowrap"
          >
            <span>Follow {site.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
