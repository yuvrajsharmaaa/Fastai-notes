'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getChapterBySlug, chapters, Chapter } from '@/lib/chapters';

export default function NotePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const chapter = getChapterBySlug(slug);

  const [iframeError, setIframeError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Get previous and next chapters
  const currentIndex = chapters.findIndex((c) => c.slug === slug);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

  useEffect(() => {
    setIsLoading(true);
    setIframeError(false);
  }, [slug]);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setIframeError(true);
    setIsLoading(false);
  };

  if (!chapter) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h1 className="text-2xl font-bold text-fg mb-4">Note Not Found</h1>
        <Link href="/" className="text-primary hover:underline">Back to All Notes</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* Page Header */}
      <div className="border-b border-border pb-6 animate-fadeIn">
        {/* Breadcrumb-ish */}
        <div className="flex items-center space-x-2 text-sm text-subtle mb-4">
             <Link href="/" className="hover:text-fg transition-colors">Notes</Link>
             <span>/</span>
             <span>Chapter {chapter.number}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-fg mb-4">{chapter.title.replace(/^Chapter \d+: /, '')}</h1>
        
        <div className="flex flex-wrap gap-2">
            {chapter.tags?.map(tag => (
                <span key={tag} className="px-2 py-0.5 bg-sidebar rounded text-xs text-subtle border border-border">
                    #{tag}
                </span>
            ))}
            {chapter.lastUpdated && (
                <span className="text-xs text-subtle self-center ml-2">Updated {chapter.lastUpdated}</span>
            )}
        </div>
      </div>

      {/* Notebook Viewer */}
      <div className="flex-1 w-full bg-bg border border-border rounded shadow-sm overflow-hidden relative min-h-[80vh]">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-bg z-10">
              <span className="text-sm text-subtle animate-pulse">Loading notebook...</span>
            </div>
          )}

          {iframeError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-sidebar">
                <p className="text-fg font-medium mb-2">Preview not available</p>
                <p className="text-sm text-subtle mb-4">Run `jupyter nbconvert` to generate the HTML for this chapter.</p>
                <code className="text-xs bg-bg p-2 rounded border border-border">jupyter nbconvert --to html notes/{slug}.ipynb</code>
            </div>
          ) : (
            <iframe
                src={`/notes/${slug}.html`}
                className="w-full h-full border-0 bg-white" 
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                title={chapter.title}
             />
          )}

          {/* Note: Iframe content (white background usually) might clash with Dark mode if not handled. 
              Since nbconvert output is usually light, it's safer to keep the iframe background white or 
              use CSS filters if we want to force dark mode (risky). 
              For now, we leave standard behavior.
          */}
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between pt-8 border-t border-border">
          {prevChapter ? (
              <Link href={`/notes/${prevChapter.slug}`} className="flex flex-col items-start group max-w-[45%]">
                  <span className="text-xs text-subtle mb-1 group-hover:text-primary transition-colors">← Previous</span>
                  <span className="text-sm font-medium text-fg truncate w-full">{prevChapter.title.replace(/^Chapter \d+: /, '')}</span>
              </Link>
          ) : <div />}

          {nextChapter ? (
              <Link href={`/notes/${nextChapter.slug}`} className="flex flex-col items-end group max-w-[45%] text-right">
                  <span className="text-xs text-subtle mb-1 group-hover:text-primary transition-colors">Next →</span>
                  <span className="text-sm font-medium text-fg truncate w-full">{nextChapter.title.replace(/^Chapter \d+: /, '')}</span>
              </Link>
          ) : <div />}
      </div>
    </div>
  );
}
