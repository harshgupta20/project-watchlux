import { notFound } from 'next/navigation';
import CollectionHero from '@/components/collection/CollectionHero';
import WatchesBrowser from '@/components/product/WatchesBrowser';
import { collections, getCollection } from '@/data/collections';

export function generateStaticParams() {
  return collections.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }) {
  const c = getCollection(params.id);
  if (!c) return { title: 'Collection' };
  return {
    title: `${c.name} Collection`,
    description: c.description,
  };
}

export default function CollectionPage({ params }) {
  const collection = getCollection(params.id);
  if (!collection) notFound();

  return (
    <>
      <CollectionHero collection={collection} />
      <WatchesBrowser initialCollection={collection.id} lockCollection />
    </>
  );
}
