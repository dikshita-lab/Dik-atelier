"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/format";
import PageHeading from "@/components/PageHeading";

export default function BagPage() {
  const { ready, bag, bagCount, subtotal, updateQuantity, removeFromBag } = useStore();

  if (!ready) {
    return (
      <div className="container-luxe py-24">
        <PageHeading eyebrow="Your Selection" title="Shopping Bag" />
      </div>
    );
  }

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="container-luxe py-16 sm:py-24">
      <PageHeading
        eyebrow="Your Selection"
        title="Shopping Bag"
        subtitle={bagCount > 0 ? `${bagCount} ${bagCount === 1 ? "item" : "items"}` : undefined}
      />

      {bag.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-serif text-2xl italic text-ink/70">Your bag is empty.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/traditional" className="btn-dark">Shop Traditional</Link>
            <Link href="/western" className="btn-outline">Shop Western</Link>
          </div>
        </div>
      ) : (
        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_380px]">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {bag.map((line) => {
              const { product } = line;
              const href = `/product/${product.slug}`;
              return (
                <li key={`${line.slug}-${line.size}`} className="flex gap-5 py-8 sm:gap-8">
                  <Link href={href} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-cream sm:w-32">
                    <Image src={product.images[0]} alt={product.name} fill sizes="128px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <div>
                        <Link href={href} className="font-serif text-xl hover:text-gold-dark sm:text-2xl">
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs uppercase tracking-[0.15em] text-stone-450">
                          {product.colour} · Size {line.size}
                        </p>
                      </div>
                      <p className="text-sm">{formatPrice(product.price * line.quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <div className="flex items-center border border-ink/20">
                        <button
                          type="button"
                          className="h-9 w-9 text-lg transition-colors hover:bg-cream"
                          onClick={() => updateQuantity(line.slug, line.size, line.quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm" aria-live="polite">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          className="h-9 w-9 text-lg transition-colors hover:bg-cream disabled:opacity-30"
                          onClick={() => updateQuantity(line.slug, line.size, line.quantity + 1)}
                          disabled={line.quantity >= 10}
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(line.slug, line.size)}
                        className="link-underline text-[11px] uppercase tracking-[0.2em] text-stone-450 hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit bg-cream p-8 lg:sticky lg:top-28">
            <h2 className="text-2xl">Order Summary</h2>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/70">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/70">Shipping</dt>
                <dd>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/15 pt-4 text-base">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-stone-450">Inclusive of all taxes</p>
            {shipping > 0 && (
              <p className="mt-6 text-xs text-gold-dark">
                Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary shipping.
              </p>
            )}
            <Link href="/checkout" className="btn-dark mt-8 w-full">
              Proceed to Checkout
            </Link>
            <Link href="/" className="mt-5 block text-center text-[11px] uppercase tracking-luxe text-ink/60 hover:text-ink">
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
