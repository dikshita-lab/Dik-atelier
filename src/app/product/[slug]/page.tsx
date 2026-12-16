import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import FadeIn from "@/components/FadeIn";
import { getCategoryName, getProductBySlug, getRelatedProducts, products, sections } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const sectionName = sections[product.section].name;
  const categoryName = getCategoryName(product.section, product.category);

  return (
    <>
      <nav aria-label="Breadcrumb" className="container-luxe py-6 text-[10px] uppercase tracking-[0.2em] text-stone-450">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/${product.section}`} className="hover:text-ink">{sectionName}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${product.section}?category=${product.category}`} className="hover:text-ink">
          {categoryName}
        </Link>
      </nav>

      <ProductDetail key={product.slug} product={product} categoryName={categoryName} />

      {related.length > 0 && (
        <section className="container-luxe mt-28 border-t border-ink/10 pt-20">
          <FadeIn className="mb-12 text-center">
            <p className="eyebrow">Complete the Look</p>
            <h2 className="mt-4 text-4xl">You may also like</h2>
          </FadeIn>
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <FadeIn key={p.id} delay={i * 90}>
                <ProductCard product={p} />
              </FadeIn>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
