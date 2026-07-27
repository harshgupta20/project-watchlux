import PageHeader from '@/components/layout/PageHeader';
import TrackOrderContent from '@/components/pages/TrackOrderContent';

export const metadata = { title: 'Track Your Order' };

export default function TrackOrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Order Tracking"
        title="Follow Its Journey"
        description="Every AETERNA travels insured and signed-for from Geneva. Enter your order reference to follow its progress."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Track Order' }]}
      />
      <TrackOrderContent />
    </>
  );
}
