import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { trackPromptCopy } from '@/lib/analytics';

interface CopyPromptButtonProps {
  promptText: string;
  promptSlug?: string;
  promptTitle?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const CopyPromptButton: React.FC<CopyPromptButtonProps> = ({
  promptText,
  promptSlug = 'prompt',
  promptTitle = 'AI Prompt',
  className = '',
  size = 'md',
  label = 'Copy',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      trackPromptCopy(promptSlug, promptTitle);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  const sizeClasses = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 text-[13px]',
    lg: 'h-[44px] px-5 text-sm',
  }[size];

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Prompt copied to clipboard' : 'Copy prompt to clipboard'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-colors whitespace-nowrap ${
        copied
          ? 'bg-[#16A34A] text-white'
          : 'bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318] hover:opacity-90'
      } ${sizeClasses} ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};
