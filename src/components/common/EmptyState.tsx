import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No items found',
  description = 'Try adjusting your search query or selecting a different category filter.',
  actionText,
  onAction,
}) => {
  return (
    <div
      data-ui="empty-state"
      className="bg-white dark:bg-[#111318] border border-transparent dark:border-[#252832] rounded-[24px] p-12 text-center my-8 transition-colors"
    >
      <div className="w-14 h-14 mx-auto rounded-full bg-[#F4F5F8] dark:bg-[#181B22] flex items-center justify-center text-[#62666F] dark:text-[#A3A6AF] mb-4">
        <SearchX className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8] mb-1.5">
        {title}
      </h3>
      <p className="text-sm text-[#62666F] dark:text-[#A3A6AF] max-w-sm mx-auto mb-6 leading-relaxed">
        {description}
      </p>
      {actionText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center h-[42px] px-5 text-sm font-semibold rounded-full bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white hover:opacity-90 transition-opacity"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
