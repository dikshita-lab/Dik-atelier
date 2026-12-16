import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions">
      <h2>Using this website</h2>
      <p>
        By using the Dik Atelier website you agree to these terms. Please read them carefully before placing an order.
      </p>
      <h2>Products and pricing</h2>
      <p>
        All prices are in Indian Rupees (₹) and include applicable taxes. Handcrafted pieces may show slight variations
        in colour, weave and embroidery — these are the mark of the artisan&rsquo;s hand, not a defect.
      </p>
      <h2>Orders</h2>
      <p>
        An order is confirmed once payment is received. We reserve the right to cancel an order if a piece becomes
        unavailable, in which case you will receive a full refund.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>
    </PolicyPage>
  );
}
