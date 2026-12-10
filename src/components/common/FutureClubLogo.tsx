import React from 'react';

interface FutureClubLogoProps {
  size?: number;
  showWordmark?: boolean;
  wordmarkSizeClass?: string;
  variant?: 'primary' | 'dark' | 'light';
  className?: string;
}

export const FutureClubLogo: React.FC<FutureClubLogoProps> = ({
  size = 36,
  showWordmark = true,
  wordmarkSizeClass = 'text-[21px]',
  variant = 'primary',
  className = '',
}) => {
  const rectFill =
    variant === 'light' ? '#FFFFFF' : variant === 'dark' ? '#111318' : '#2B59FF';
  const strokeColor =
    variant === 'light' ? '#2B59FF' : variant === 'dark' ? '#9DB7FF' : '#FFFFFF';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <rect width="40" height="40" rx="11" fill={rectFill} />
        <path
          d="M13 30V15.5a5.5 5.5 0 0 1 5.5-5.5H27M13 20.5h12M21 16.5l4 4-4 4"
          fill="none"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-bold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] leading-none ${wordmarkSizeClass}`}
        >
          futureclub<span className="text-[#8A8E98]">.tech</span>
        </span>
      )}
    </span>
  );
};
