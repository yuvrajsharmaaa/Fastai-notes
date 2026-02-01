'use client';

import Link from 'next/link';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className = '' }: SidebarProps) {
  const sections = [
    { name: 'All Posts', icon: '📝', href: '/' },
    { name: 'Favorites', icon: '⭐', href: '#' },
    { name: 'Tags', icon: '🏷️', href: '#' },
    { name: 'About', icon: '👤', href: '#' },
  ];

  return (
    <aside className={`w-[240px] h-screen bg-sidebar border-r border-border flex flex-col p-3 ${className}`}>
      <div className="flex items-center space-x-2 px-3 py-4 mb-4">
        <div className="w-5 h-5 bg-fg rounded-sm" /> {/* Minimal logo placeholder */}
        <span className="font-semibold text-fg">Fastbook</span>
      </div>

      <nav className="flex-1">
        <ul className="space-y-1">
          {sections.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="flex items-center space-x-3 px-3 py-1.5 text-sm text-fg/80 hover:bg-black/5 dark:hover:bg-white/5 rounded transition-colors"
                title={item.name === 'All Posts' ? 'Available' : 'Coming soon'}
              >
                <span className="text-base opacity-70">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 px-3">
          <h3 className="text-xs font-semibold text-fg/40 uppercase mb-2">My Lists</h3>
          <ul className="space-y-1">
            <li>
              <Link href="#" className="flex items-center space-x-2 text-sm text-fg/60 hover:text-fg py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>Reading List</span>
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center space-x-2 text-sm text-fg/60 hover:text-fg py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>completed</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="p-3 border-t border-border">
         <span className="text-xs text-fg/40">v1.0.0</span>
      </div>
    </aside>
  );
}
