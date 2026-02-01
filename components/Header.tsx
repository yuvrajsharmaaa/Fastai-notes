'use client';

import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  onMenuClick: () => void;
  title?: string;
}

export default function Header({ onMenuClick, title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-sm border-b border-border h-12 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center space-x-3">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-dark-hover transition-colors text-fg"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Breadcrumb / Title */}
        <div className="flex items-center text-sm">
          <span className="text-fg font-medium truncate max-w-[200px] sm:max-w-none">
            {title || 'Deep Learning for Coders'}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
