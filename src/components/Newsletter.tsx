"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="container-luxe max-w-2xl text-center">
        <p className="eyebrow">The Atelier Letter</p>
        <h2 className="mt-4 text-4xl sm:text-5xl">Be the first to know</h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink/70">
          New collections, private previews and stories from our artisans — delivered gently, a few times a season.
        </p>
        {done ? (
          <p className="mt-10 font-serif text-2xl italic text-gold-dark">
            Thank you — you&rsquo;re on the list.
          </p>
        ) : (
          <form
            className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row sm:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              // Placeholder: connect to your email provider (e.g. Mailchimp, Klaviyo) here.
              setDone(true);
            }}
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="input-luxe flex-1"
            />
            <button type="submit" className="btn-dark shrink-0">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
