"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p className="font-serif text-2xl italic text-gold-dark">
        Thank you for writing to us. We&rsquo;ll be in touch within one working day.
      </p>
    );
  }

  return (
    <form
      className="grid gap-6 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        // Placeholder: send the message to your inbox or CRM here.
        setSent(true);
      }}
    >
      <label className="block">
        <span className="sr-only">Name</span>
        <input required name="name" placeholder="Name" className="input-luxe" />
      </label>
      <label className="block">
        <span className="sr-only">Email</span>
        <input required type="email" name="email" placeholder="Email" className="input-luxe" />
      </label>
      <label className="block sm:col-span-2">
        <span className="sr-only">Subject</span>
        <select name="subject" defaultValue="" required className="input-luxe">
          <option value="" disabled>
            How can we help?
          </option>
          <option>Order enquiry</option>
          <option>Sizing &amp; fit</option>
          <option>Bridal appointment</option>
          <option>Returns &amp; exchanges</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="sr-only">Message</span>
        <textarea required name="message" rows={4} placeholder="Your message" className="input-luxe resize-none" />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-dark">
          Send Message
        </button>
      </div>
    </form>
  );
}
