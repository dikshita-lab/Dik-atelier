import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Shipping" };

export default function ShippingPage() {
  return (
    <PolicyPage title="Shipping">
      <h2>Delivery within India</h2>
      <p>
        We ship across India. Ready-to-ship pieces are dispatched within 3–5 working days and usually arrive within
        5–8 working days. Made-to-order and bridal pieces have their own timelines, shared at the time of order.
      </p>
      <h2>Shipping charges</h2>
      <p>Shipping is complimentary on orders above ₹5,000. A flat fee of ₹250 applies to smaller orders.</p>
      <h2>International shipping</h2>
      <p>International delivery is coming soon. Please contact client care for assistance in the meantime.</p>
    </PolicyPage>
  );
}
