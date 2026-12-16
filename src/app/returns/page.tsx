import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Returns & Exchanges" };

export default function ReturnsPage() {
  return (
    <PolicyPage title="Returns & Exchanges">
      <h2>Exchanges</h2>
      <p>
        We accept exchanges within 7 days of delivery on unworn, unwashed pieces with all original tags and packaging
        intact.
      </p>
      <h2>Returns</h2>
      <p>
        Ready-to-wear pieces may be returned for store credit within 7 days of delivery. Customised, altered,
        made-to-order and sale pieces are not eligible for return.
      </p>
      <h2>How to request</h2>
      <p>Write to our client care team with your order number and we will arrange a pickup.</p>
    </PolicyPage>
  );
}
