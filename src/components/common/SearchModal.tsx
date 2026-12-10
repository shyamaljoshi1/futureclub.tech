import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Wrench,
  Sparkles,
  BookOpen,
  Layers,
  PlayCircle,
  Newspaper,
} from 'lucide-react';
import { globalSearch, SearchResultItem } from '@/lib/data';
import { trackSearchQuery } from '@/lib/analytics';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex].url);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, navigate, onClose]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    const hits = globalSearch(val);
    setResults(hits);
    setSelectedIndex(0);
    if (val.length > 2) {
      trackSearchQuery(val, hits.length);
    }
  };

  const handleSelect = (url: string) => {
    navigate(url);
    onClose();
  };

  if (!isOpen) return null;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'news':
        return <Newspaper className="w-4 h-4" aria-hidden="true" />;
      case 'series':
        return <PlayCircle className="w-4 h-4" aria-hidden="true" />;
      case 'tool':
        return <Wrench className="w-4 h-4" aria-hidden="true" />;
      case 'prompt':
        return <Sparkles className="w-4 h-4" aria-hidden="true" />;
      case 'resource':
        return <BookOpen className="w-4 h-4" aria-hidden="true" />;
      case 'collection':
        return <Layers className="w-4 h-4" aria-hidden="true" />;
      default:
        return <Search className="w-4 h-4" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#111318]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        data-ui="search-dialog"
        className="w-full max-w-2xl rounded-[28px] bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Bar */}
        <div className="flex items-center gap-3 px-5 py-4 bg-[#F4F5F8] dark:bg-[#181B22] border-b border-[#EEF0F3] dark:border-[#252832]">
          <Search className="w-5 h-5 text-[#62666F] dark:text-[#A3A6AF] flex-shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            id="search-modal-title"
            value={query}
            onChange={handleSearch}
            placeholder="Search AI tools, prompts, guides, collections..."
            className="w-full bg-transparent text-sm sm:text-base text-[#111318] dark:text-[#F4F5F8] placeholder-[#8A8E98] dark:placeholder-[#7C808A] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setResults([]);
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              className="w-7 h-7 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] flex items-center justify-center text-[#62666F] dark:text-[#A3A6AF] hover:text-[#111318] dark:hover:text-[#F4F5F8] transition-colors flex-shrink-0"
              aria-label="Clear query"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] text-[#62666F] dark:text-[#A3A6AF] flex-shrink-0">
              Esc
            </kbd>
          )}
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-3">
          {query.trim().length >= 2 && results.length === 0 ? (
            <div className="py-10 px-4 text-center text-sm text-[#62666F] dark:text-[#A3A6AF]">
              No resources found matching &quot;{query}&quot;. Try searching for &quot;Claude&quot;, &quot;LinkedIn&quot;, or &quot;Coding&quot;.
            </div>
          ) : results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={`${item.type}-${item.id}`}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.url)}
                      className={`w-full text-left px-3.5 py-3 rounded-[16px] flex items-center justify-between gap-3 transition-colors ${
                        isSelected
                          ? 'bg-[#E6ECFF]/70 dark:bg-[#182348] text-[#111318] dark:text-[#F4F5F8]'
                          : 'text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22]'
                      }`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <span className="w-9 h-9 rounded-[12px] bg-[#E6ECFF] dark:bg-[#182348] text-[#2B59FF] dark:text-[#9DB7FF] flex items-center justify-center flex-shrink-0">
                          {getTypeIcon(item.type)}
                        </span>
                        <div className="truncate">
                          <p className="text-sm font-semibold text-[#111318] dark:text-[#F4F5F8] truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#62666F] dark:text-[#A3A6AF] truncate mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        {item.badge && (
                          <span className="text-[11px] font-semibold capitalize px-2.5 py-0.5 rounded-full bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
                            {item.badge}
                          </span>
                        )}
                        <ArrowRight className="w-4 h-4 text-[#8A8E98] dark:text-[#7C808A]" aria-hidden="true" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-5 px-2">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8A8E98] dark:text-[#7C808A] mb-3 px-1">
                Quick Suggestions
              </p>
              <div className="flex flex-wrap gap-2">
                {['ChatGPT', 'Claude 3.5', 'Cursor', 'Midjourney', 'LinkedIn Prompts', 'Cold Email', 'Generative UI'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      setResults(globalSearch(s));
                      setSelectedIndex(0);
                    }}
                    className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] border border-[#EEF0F3] dark:border-[#252832] text-[#3A3D46] dark:text-[#D4D6DC] hover:border-[#2B59FF] hover:text-[#2B59FF] dark:hover:text-[#9DB7FF] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-[#F4F5F8] dark:bg-[#181B22] border-t border-[#EEF0F3] dark:border-[#252832] flex items-center justify-between text-xs text-[#62666F] dark:text-[#A3A6AF]">
          <span className="hidden sm:inline">Use arrow keys to navigate, Enter to select</span>
          <span>The Future Guy AI Directory</span>
        </div>
      </div>
    </div>
  );
};
