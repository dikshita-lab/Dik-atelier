import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy">
      <h2>Information we collect</h2>
      <p>
        We collect the information you share with us when you place an order, subscribe to our newsletter or contact
        us — such as your name, email address, phone number and delivery address.
      </p>
      <h2>How we use it</h2>
      <p>
        We use your information to fulfil orders, provide client care and, if you choose, send you news about our
        collections. We never sell your personal information.
      </p>
      <h2>Your bag and wishlist</h2>
      <p>Your shopping bag and wishlist are stored only in your own browser on this device.</p>
      <h2>Contact</h2>
      <p>For any privacy questions, please reach out through our contact page.</p>
    </PolicyPage>
  );
}
