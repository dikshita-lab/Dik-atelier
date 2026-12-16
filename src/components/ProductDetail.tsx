"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/format";
import { useStore } from "@/lib/store";
import { HeartIcon } from "./Icons";

export default function ProductDetail({ product, categoryName }: { product: Product; categoryName: string }) {
  const { addToBag, isWishlisted, toggleWishlist } = useStore();
  const [active, setActive] = useState(0);
  const oneSize = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(oneSize ? product.sizes[0] : null);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const saved = isWishlisted(product.slug);

  const handleAdd = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    addToBag(product.slug, size, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div className="container-luxe grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      {/* Gallery */}
      <div className="flex flex-col-reverse gap-4 sm:flex-row">
        <div className="flex gap-3 sm:w-20 sm:flex-col" role="tablist" aria-label="Product images">
          {product.images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setActive(i)}
              className={`relative aspect-[3/4] w-16 overflow-hidden bg-cream transition-opacity duration-300 sm:w-full ${
                active === i ? "opacity-100 ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "opacity-50 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
        <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-cream">
          {product.images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === 0 ? product.name : `${product.name}, view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">{categoryName}</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{product.name}</h1>
        <p className="mt-5 text-lg">
          {formatPrice(product.price)}
          {product.compareAtPrice && (
            <span className="ml-3 text-base text-stone-450 line-through">{formatPrice(product.compareAtPrice)}</span>
          )}
        </p>
        <p className="mt-1 text-xs text-stone-450">Inclusive of all taxes</p>

        <p className="mt-8 leading-relaxed text-ink/75">{product.description}</p>
        <p className="mt-5 text-sm">
          <span className="text-stone-450">Colour:</span> {product.colour}
        </p>

        {/* Size */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">Size{size ? `: ${size}` : ""}</p>
            <Link href="/contact" className="link-underline text-[11px] uppercase tracking-[0.15em] text-stone-450">
              Size guide
            </Link>
          </div>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                className={`min-w-14 border px-4 py-3 text-xs tracking-wider transition-colors duration-300 ${
                  size === s ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeError && <p className="mt-3 text-xs text-red-700">Please select a size.</p>}
        </div>

        {/* Actions */}
        <div className="mt-8 flex gap-3">
          <button type="button" onClick={handleAdd} className="btn-dark flex-1">
            {added ? "Added to Bag ✓" : "Add to Bag"}
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.slug)}
            aria-pressed={saved}
            className={`btn-outline px-5 ${saved ? "border-gold text-gold hover:border-ink" : ""}`}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          >
            <HeartIcon filled={saved} className="h-4 w-4" />
            <span className="hidden sm:inline">{saved ? "Saved" : "Add to Wishlist"}</span>
          </button>
        </div>
        {added && (
          <Link href="/bag" className="mt-4 inline-block text-[11px] uppercase tracking-luxe text-gold-dark link-underline">
            View bag &amp; checkout
          </Link>
        )}

        <p className="mt-6 text-xs text-stone-450">
          Complimentary shipping on orders above {formatPrice(FREE_SHIPPING_THRESHOLD)} · Dispatched in 3–5 working days
        </p>

        {/* Accordions */}
        <div className="mt-10 border-t border-ink/10">
          <Accordion title="Fabric & Details" defaultOpen>
            <p>{product.fabric}</p>
          </Accordion>
          <Accordion title="Care">
            <ul className="list-inside list-disc space-y-1">
              {product.care.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Shipping & Returns">
            <p>
              Delivered across India in 5–8 working days. Exchanges accepted within 7 days of delivery on unworn pieces
              with tags intact. Read our <Link href="/shipping" className="underline">shipping</Link> and{" "}
              <Link href="/returns" className="underline">returns</Link> policies.
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left text-[11px] uppercase tracking-luxe"
      >
        {title}
        <span className={`text-lg leading-none transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div
        className={`grid text-sm leading-relaxed text-ink/75 transition-all duration-500 ${
          open ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
