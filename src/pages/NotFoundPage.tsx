import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { updatePageSeo } from '@/lib/seo';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    updatePageSeo({
      title: '404: Page Not Found | The Future Guy AI',
      description: 'The page you requested could not be found.',
    });
  }, []);

  return (
    <div className="py-12">
      <div className="max-w-lg mx-auto bg-white dark:bg-[#111318] rounded-[28px] p-8 sm:p-12 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-[20px] bg-[#E6ECFF] dark:bg-[#182348] flex items-center justify-center text-[#2B59FF] dark:text-[#9DB7FF] text-2xl font-bold">
          404
        </div>

        <div className="space-y-2.5">
          <h1 className="text-2xl sm:text-[32px] font-semibold tracking-[-0.03em] text-[#111318] dark:text-[#F4F5F8]">
            Page Not Found
          </h1>
          <p className="text-[15px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
            The resource or directory you were looking for has moved, expired, or does not exist.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="fc-btn bg-[#2B59FF] hover:bg-[#1F3FC2] text-white"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/tools"
            className="fc-btn bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] hover:bg-[#E6E8EE] dark:hover:bg-[#22252F]"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Explore Tools</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
