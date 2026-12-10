import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  Home,
  Newspaper,
  LayoutGrid,
  Code2,
  PlayCircle,
} from 'lucide-react';
import { getNavigation } from '@/lib/data';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { SearchModal } from '@/components/common/SearchModal';
import { FutureClubLogo } from '@/components/common/FutureClubLogo';

const getTabIcon = (href: string) => {
  switch (href) {
    case '/':
      return Home;
    case '/news':
      return Newspaper;
    case '/tools':
      return LayoutGrid;
    case '/prompts':
      return Code2;
    case '/series':
      return PlayCircle;
    default:
      return LayoutGrid;
  }
};

const isRouteActive = (pathname: string, href: string): boolean => {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname === href || pathname.startsWith(href);
};

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const location = useLocation();
  const nav = getNavigation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (!searchModalOpen) {
          e.preventDefault();
          setSearchModalOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [searchModalOpen]);

  return (
    <>
      <header
        data-ui="site-header"
        className="sticky top-0 z-40 w-full bg-[#EDEEF2]/95 dark:bg-[#0B0D12]/95 backdrop-blur-md border-b border-[#E2E4EA] dark:border-[#252832] transition-colors"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          {/* Brand Logo / Wordmark */}
          <Link
            to="/"
            className="flex items-center hover:opacity-90 transition-opacity py-0.5 flex-shrink-0"
            aria-label="futureclub.tech homepage"
          >
            <FutureClubLogo size={36} wordmarkSizeClass="text-[21px]" />
          </Link>

          {/* Desktop Floating Pill Nav */}
          <nav
            className="hidden md:flex items-center gap-0.5 bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] rounded-full p-[5px]"
            aria-label="Main navigation"
          >
            {nav.primary.map((item) => {
              const isActive = isRouteActive(location.pathname, item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`h-9 px-4 rounded-full text-[14.5px] font-medium flex items-center whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                      : 'text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Search, Theme, CTA, Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            {/* Desktop Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Search tools and prompts"
              className="hidden sm:flex items-center gap-2 w-[200px] lg:w-[220px] h-[44px] px-4 bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] rounded-full text-sm text-[#62666F] dark:text-[#A3A6AF] hover:border-[#C9CCD4] dark:hover:border-[#3A3E4C] transition-colors"
            >
              <Search className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span className="flex-1 text-left">Search</span>
              <kbd className="font-mono text-[11px] bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF] rounded-md px-1.5 py-0.5">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Search tools and prompts"
              className="sm:hidden w-11 h-11 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] text-[#111318] dark:text-[#F4F5F8] grid place-items-center hover:bg-[#F4F5F8] dark:hover:bg-[#181B22] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* External Instagram CTA */}
            <a
              href={nav.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 h-[44px] px-5 rounded-full bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>{nav.cta.label}</span>
              <span aria-hidden="true">↗</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-11 h-11 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] text-[#111318] dark:text-[#F4F5F8] flex items-center justify-center hover:bg-[#F4F5F8] dark:hover:bg-[#181B22] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden px-4 pb-4 pt-1">
            <div className="bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] rounded-[24px] p-3 space-y-3 shadow-[0_18px_40px_-16px_rgba(17,19,24,.18)]">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {nav.primary.map((item) => {
                  const isActive = isRouteActive(location.pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                          : 'text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-[#EEF0F3] dark:border-[#252832]">
                <a
                  href={nav.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-full bg-[#111318] text-white dark:bg-[#F4F5F8] dark:text-[#111318] text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                >
                  <span>Follow on Instagram ({nav.cta.label})</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Floating Tab Bar */}
      <nav
        aria-label="Mobile tab bar"
        className="md:hidden fixed left-3 right-3 bottom-3 z-40 flex items-center justify-around bg-white/95 dark:bg-[#111318]/95 backdrop-blur-md border border-[#E2E4EA] dark:border-[#252832] rounded-full p-1.5 shadow-[0_18px_40px_-16px_rgba(17,19,24,.3)]"
      >
        {nav.primary.map((item) => {
          const isActive = isRouteActive(location.pathname, item.href);
          const Icon = getTabIcon(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex-1 py-1.5 px-2 rounded-full flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium leading-none whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white'
                  : 'text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
