"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategoryName } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";
import { HeartIcon } from "./Icons";

const SIZES = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.slug);
  const [main, hover] = product.images;
  const href = `/product/${product.slug}`;

  return (
    <article className="group">
      <Link href={href} className="block" tabIndex={-1} aria-hidden>
        <div className="relative aspect-[3/4] overflow-hidden bg-cream">
          <Image
            src={main}
            alt=""
            fill
            priority={priority}
            sizes={SIZES}
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
          {hover && (
            <Image
              src={hover}
              alt=""
              fill
              sizes={SIZES}
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
          {product.isNew && (
            <span className="absolute left-3 top-3 bg-ivory/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]">
              New
            </span>
          )}
          <span className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-ivory/90 py-3 text-center text-[10px] uppercase tracking-luxe transition-transform duration-500 group-hover:translate-y-0 md:block">
            View Piece
          </span>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <Link href={href} className="min-w-0 flex-1 space-y-1.5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone-450">
            {getCategoryName(product.section, product.category)}
          </p>
          <h3 className="font-serif text-lg leading-snug sm:text-xl">{product.name}</h3>
          <p className="text-sm">
            {formatPrice(product.price)}
            {product.compareAtPrice && (
              <span className="ml-2 text-stone-450 line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
          </p>
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`-mr-1 p-1 transition-colors ${saved ? "text-gold" : "text-ink/50 hover:text-ink"}`}
        >
          <HeartIcon filled={saved} className="h-[18px] w-[18px]" />
        </button>
      </div>
    </article>
  );
}
