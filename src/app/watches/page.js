import PageHeader from '@/components/layout/PageHeader';
import WatchesBrowser from '@/components/product/WatchesBrowser';

export const metadata = {
  title: 'All Timepieces',
  description: 'Explore the complete AETERNA collection — six worlds of haute horlogerie, from ultra-thin dress watches to the flying tourbillon.',
};

export default function WatchesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Complete Collection"
        title="Every Timepiece"
        description="Twenty-four references across six collections, each conceived, engineered, and finished by hand in Geneva. Refine to find the piece meant for you."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'All Watches' }]}
      />
      <WatchesBrowser />
    </>
  );
}
