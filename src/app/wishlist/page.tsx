"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { getProductBySlug, type Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import PageHeading from "@/components/PageHeading";

export default function WishlistPage() {
  const { ready, wishlist } = useStore();
  const items = wishlist.map(getProductBySlug).filter((p): p is Product => Boolean(p));

  return (
    <div className="container-luxe py-16 sm:py-24">
      <PageHeading eyebrow="Saved for Later" title="Wishlist" />
      {ready && items.length === 0 && (
        <div className="mt-16 text-center">
          <p className="font-serif text-2xl italic text-ink/70">You haven&rsquo;t saved any pieces yet.</p>
          <Link href="/" className="btn-dark mt-10">Discover the Collections</Link>
        </div>
      )}
      {items.length > 0 && (
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
