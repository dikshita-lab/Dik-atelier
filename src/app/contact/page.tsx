import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { siteImages } from "@/data/products";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Dik Atelier client care team.",
};

// Placeholder contact details — replace with your own.
const details = [
  { label: "Client Care", lines: ["care@dikatelier.example", "+91 00000 00000", "Mon – Sat, 10am – 7pm IST"] },
  { label: "The Atelier", lines: ["Studio address to be added", "By appointment only"] },
];

export default function ContactPage() {
  return (
    <div className="container-luxe grid gap-16 py-16 sm:py-24 lg:grid-cols-2 lg:gap-24">
      <div className="animate-fadeUp">
        <p className="eyebrow">Client Care</p>
        <h1 className="mt-4 text-5xl sm:text-6xl">Get in touch</h1>
        <p className="mt-6 max-w-md leading-relaxed text-ink/70">
          Whether it&rsquo;s sizing, styling, a bridal appointment or an order enquiry, our team is here to help.
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.label}>
              <p className="eyebrow mb-3">{d.label}</p>
              {d.lines.map((l) => (
                <p key={l} className="text-sm leading-7 text-ink/80">{l}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-14">
          <ContactForm />
        </div>
      </div>

      <div className="relative hidden aspect-[4/5] overflow-hidden bg-cream lg:block">
        <Image src={siteImages.contact} alt="" fill sizes="50vw" className="animate-fadeIn object-cover" />
      </div>
    </div>
  );
}
