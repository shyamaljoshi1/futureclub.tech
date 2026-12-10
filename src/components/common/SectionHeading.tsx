import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  linkText,
  linkHref,
  className = '',
}) => {
  return (
    <div
      data-ui="section-header"
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 ${className}`}
    >
      <div>
        <h2 className="text-3xl sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111318] dark:text-[#F4F5F8]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-base text-[#62666F] dark:text-[#A3A6AF] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {linkText && linkHref && (
        <Link
          to={linkHref}
          className="self-start sm:self-auto flex-shrink-0 h-[42px] px-5 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] text-sm font-semibold text-[#111318] dark:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <span>{linkText}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
};
