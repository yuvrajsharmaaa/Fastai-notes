'use client';

import { useState } from 'react';
import { chapters, searchChapters } from '@/lib/chapters';
import ChapterCard from '@/components/ChapterCard';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredChapters = searchQuery ? searchChapters(searchQuery) : chapters;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title Block */}
      <div className="space-y-4 mb-12">
        <div className="w-16 h-16 bg-sidebar rounded-lg flex items-center justify-center text-4xl mb-4 border border-border shadow-sm">
           📚
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-fg">Deep Learning for Coders</h1>
        <p className="text-xl text-subtle max-w-2xl">
           A comprehensive collection of fastai notebooks, re-imagined as a minimal digital garden. 
           Start your journey from the basics to advanced production models.
        </p>
        
        {/* Search */}
        <div className="relative max-w-md pt-4">
            <input 
               type="text" 
               placeholder="Search notes..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-sidebar border border-border rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary text-sm transition-shadow shadow-sm"
            />
        </div>
      </div>

      <div className="border-b border-border mb-8" />

      {/* Grid */}
      <section>
        <h2 className="text-sm font-semibold text-subtle uppercase tracking-wider mb-6">
            {searchQuery ? 'Search Results' : 'All Notes'}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredChapters.map((chapter) => (
            <ChapterCard key={chapter.slug} chapter={chapter} />
          ))}
        </div>

        {filteredChapters.length === 0 && (
            <div className="py-12 text-center text-subtle">
                No notes found matching your search.
            </div>
        )}
      </section>
    </div>
  );
}
