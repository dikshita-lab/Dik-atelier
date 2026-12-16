"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/format";
import PageHeading from "@/components/PageHeading";

/**
 * Checkout placeholder.
 * TODO: Integrate Razorpay here — create an order on the server (e.g. a route handler
 * at src/app/api/razorpay/order/route.ts), open Razorpay Checkout with the returned
 * order id, then verify the payment signature on the server before confirming the order.
 */
export default function CheckoutPage() {
  const { ready, bag, subtotal } = useStore();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  return (
    <div className="container-luxe max-w-2xl py-16 text-center sm:py-24">
      <PageHeading eyebrow="Secure Checkout" title="Checkout" />
      {ready && bag.length === 0 ? (
        <>
          <p className="mt-12 text-ink/70">Your bag is empty.</p>
          <Link href="/" className="btn-dark mt-8">Continue Shopping</Link>
        </>
      ) : (
        <>
          <p className="mx-auto mt-12 max-w-md leading-relaxed text-ink/70">
            Online payments are coming soon. To place an order today, please contact our client care team and we will
            assist you personally.
          </p>
          {ready && (
            <p className="mt-8 font-serif text-3xl">
              Order total: {formatPrice(subtotal + shipping)}
            </p>
          )}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-dark">Contact Client Care</Link>
            <Link href="/bag" className="btn-outline">Back to Bag</Link>
          </div>
        </>
      )}
    </div>
  );
}
