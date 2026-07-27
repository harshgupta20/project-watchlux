import SectionHeading from '@/components/ui/SectionHeading';
import ProductRail from '@/components/product/ProductRail';
import { getRelated } from '@/data/products';
import { getCollection } from '@/data/collections';

export default function RelatedProducts({ product }) {
  const related = getRelated(product, 4);
  const collection = getCollection(product.collection);
  return (
    <section className="border-t border-hairline py-24">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="You May Also Admire"
          title={`More from ${collection?.name}`}
          description="Pieces that share the maison’s hand and the collection’s spirit."
          className="mb-12"
        />
        <ProductRail products={related} />
      </div>
    </section>
  );
}
