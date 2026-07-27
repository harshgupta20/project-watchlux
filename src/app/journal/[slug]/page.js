import { notFound } from 'next/navigation';
import JournalArticle from '@/components/pages/JournalArticle';
import { journal, getArticle } from '@/data/journal';

export function generateStaticParams() {
  return journal.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const a = getArticle(params.slug);
  if (!a) return { title: 'Journal' };
  return { title: a.title, description: a.excerpt };
}

export default function ArticlePage({ params }) {
  const article = getArticle(params.slug);
  if (!article) notFound();
  return <JournalArticle article={article} />;
}
