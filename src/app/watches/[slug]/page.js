import { notFound } from 'next/navigation';
import ProductDetail from '@/components/product/detail/ProductDetail';
import { products, getProduct } from '@/data/products';
import { getCollection } from '@/data/collections';
import { formatPrice } from '@/lib/utils';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProduct(params.slug);
  if (!p) return { title: 'Timepiece' };
  return {
    title: `${p.name} · ${formatPrice(p.price)}`,
    description: p.shortDesc,
    openGraph: { title: `${p.name} — AETERNA`, description: p.shortDesc },
  };
}

export default function ProductPage({ params }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
