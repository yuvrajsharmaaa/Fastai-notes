import { chapters } from '@/lib/chapters';

export function generateStaticParams() {
  return chapters.map((chapter) => ({
    slug: chapter.slug,
  }));
}

export default function NoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
