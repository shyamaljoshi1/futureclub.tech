import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/lib/theme';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      className={`w-11 h-11 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] flex items-center justify-center text-[#111318] dark:text-[#F4F5F8] hover:bg-[#F4F5F8] dark:hover:bg-[#181B22] transition-colors ${className}`}
    >
      {theme === 'light' ? (
        <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
      ) : (
        <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
};
