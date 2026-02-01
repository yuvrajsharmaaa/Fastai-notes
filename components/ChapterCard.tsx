import Link from 'next/link';
import { Chapter } from '@/lib/chapters';

interface ChapterCardProps {
  chapter: Chapter;
}

export default function ChapterCard({ chapter }: ChapterCardProps) {
  return (
    <Link href={`/notes/${chapter.slug}`} className="block group">
      <article className="h-full bg-bg border border-border hover:bg-notion-hover dark:hover:bg-notion-dark-hover transition-colors rounded-md p-5 flex flex-col shadow-sm hover:shadow-md">
        {/* Top: Metadata */}
        <div className="flex items-center space-x-2 text-xs text-notion-gray mb-3">
            <span>Chapter {chapter.number}</span>
            {chapter.lastUpdated && (
                <>
                <span>•</span>
                <span>{chapter.lastUpdated}</span>
                </>
            )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-fg mb-2 group-hover:text-fg/80 transition-colors">
          {chapter.title.replace(/^Chapter \d+: /, '')}
        </h3>

        {/* Description */}
        <p className="text-sm text-notion-gray line-clamp-2 mb-4 flex-grow">
          {chapter.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {chapter.tags?.map((tag) => (
            <span 
              key={tag} 
              className="px-1.5 py-0.5 rounded text-[10px] bg-sidebar text-fg/70 border border-border"
            >
              {tag}
            </span>
          ))}
          {!chapter.tags && (
             <span className="px-1.5 py-0.5 rounded text-[10px] bg-sidebar text-fg/70 border border-border">
                Deep Learning
             </span>
          )}
        </div>
      </article>
    </Link>
  );
}
