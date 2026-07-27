import PageHeader from '@/components/layout/PageHeader';
import CollectionsIndex from '@/components/collection/CollectionsIndex';

export const metadata = {
  title: 'Collections',
  description: 'Six worlds of haute horlogerie — Aeon, Meridian, Abyss, Tempo, Celestial, and Heritage.',
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Six Worlds, One Maison"
        title="The Collections"
        description="Each collection is a distinct dialect of the same language — craft, restraint, and time kept beautifully. Choose the world that speaks to you."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Collections' }]}
      />
      <CollectionsIndex />
    </>
  );
}
