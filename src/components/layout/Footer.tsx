import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getFooter, getSiteConfig } from '@/lib/data';
import { FutureClubLogo } from '@/components/common/FutureClubLogo';

export const Footer: React.FC = () => {
  const footer = getFooter();
  const site = getSiteConfig();

  return (
    <footer
      data-ui="site-footer"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-16 pb-28 md:pb-8"
    >
      {/* Main Bento Footer Card */}
      <div className="bg-white dark:bg-[#111318] border border-transparent dark:border-[#252832] rounded-[28px] p-7 sm:p-11 transition-colors">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand info column */}
          <div className="lg:col-span-2 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center hover:opacity-90 transition-opacity"
              aria-label="futureclub.tech homepage"
            >
              <FutureClubLogo size={32} wordmarkSizeClass="text-[19px]" />
            </Link>

            <p className="text-sm text-[#62666F] dark:text-[#A3A6AF] max-w-sm leading-relaxed">
              {footer.aboutText}
            </p>

            <div>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[42px] px-5 rounded-full bg-[#111318] text-white dark:bg-[#2B59FF] text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>Follow {site.instagramHandle} on Instagram</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* All Footer Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {footer.columns.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h3 className="text-[13px] font-semibold text-[#111318] dark:text-[#F4F5F8]">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#62666F] dark:text-[#A3A6AF] hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] transition-colors inline-flex items-center gap-1"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3 h-3 opacity-75" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="text-[#62666F] dark:text-[#A3A6AF] hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="pt-5 px-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[13px] text-[#62666F] dark:text-[#A3A6AF]">
        <p className="max-w-3xl leading-relaxed">
          {footer.copyright} · {footer.disclaimer}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 flex-shrink-0">
          {footer.legal.map((item) =>
            item.isExternal ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </div>
    </footer>
  );
};
