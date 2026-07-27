import PageHeader from '@/components/layout/PageHeader';
import JournalIndex from '@/components/pages/JournalIndex';

export const metadata = {
  title: 'The Journal',
  description: 'Stories of time, told slowly — essays on horology, craft, and the maison from the AETERNA atelier.',
};

export default function JournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dispatches from Geneva"
        title="The Journal"
        description="Stories of time, told slowly. Essays on horology, craft, and the quiet obsessions of the atelier."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Journal' }]}
      />
      <JournalIndex />
    </>
  );
}
