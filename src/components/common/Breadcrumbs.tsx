import React from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav aria-label="Breadcrumb" className={`mb-4 ${className}`}>
      <ol className="flex items-center flex-wrap gap-2 text-sm text-[#62666F] dark:text-[#A3A6AF]">
        <li>
          <Link
            to="/"
            className="hover:text-[#111318] dark:hover:text-[#F4F5F8] transition-colors"
          >
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2 min-w-0">
              <span className="text-[#8A8E98] dark:text-[#7C808A] select-none" aria-hidden="true">
                /
              </span>
              {isLast || !item.href ? (
                <span
                  className="text-[#111318] dark:text-[#F4F5F8] font-medium truncate max-w-[240px] sm:max-w-xs"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="hover:text-[#111318] dark:hover:text-[#F4F5F8] transition-colors truncate max-w-[200px] sm:max-w-xs"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
