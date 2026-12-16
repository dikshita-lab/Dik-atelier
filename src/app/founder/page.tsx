import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

// Photos live in public/images/founder/. Importing them lets next/image
// know their size and show a soft blurred preview while they load.
import founder1 from "../../../public/images/founder/founder-1.jpg";
import founder2 from "../../../public/images/founder/founder-2.jpg";
import founder3 from "../../../public/images/founder/founder-3.jpg";
import founder4 from "../../../public/images/founder/founder-4.jpg";
import founder5 from "../../../public/images/founder/founder-5.jpg";
import founder6 from "../../../public/images/founder/founder-6.jpg";
import founder7 from "../../../public/images/founder/founder-7.jpg";

export const metadata: Metadata = {
  title: "Meet the Founder",
  description: "Meet Dikshita, the founder of Dik Atelier.",
};

const gallery = [
  { src: founder3, alt: "Dikshita in an ivory hand-embellished gown beside a painting" },
  { src: founder2, alt: "Dikshita in a lavender embroidered saree" },
  { src: founder6, alt: "Dikshita in a blush saree with a pearl cape on a festive evening" },
  { src: founder4, alt: "Dikshita in an ivory embellished gown" },
  { src: founder7, alt: "Dikshita in a blush saree with a pearl cape, surrounded by festive lights" },
  { src: founder5, alt: "Dikshita smiling in an ivory gown with sheer sleeves" },
];

export default function FounderPage() {
  return (
    <>
      {/* Hero */}
      <section className="container-luxe grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-24 lg:py-20">
        <div className="relative aspect-[3/4] overflow-hidden bg-cream lg:aspect-[4/5]">
          <Image
            src={founder1}
            alt="Dikshita, founder of Dik Atelier, in a lavender embroidered saree"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="animate-slowZoom object-cover object-[50%_20%]"
          />
        </div>
        <div className="text-center lg:text-left">
          <p className="eyebrow animate-fadeUp">Meet the Founder</p>
          <h1 className="mt-6 animate-fadeUp [animation-delay:200ms]">
            <span className="block text-6xl sm:text-7xl lg:text-8xl">Dikshita</span>
            <span className="mt-4 block font-serif text-2xl italic text-gold-dark sm:text-3xl">
              – Founder, Dik Atelier
            </span>
          </h1>
          <div className="mx-auto mt-10 h-px w-16 animate-fadeUp bg-gold [animation-delay:400ms] lg:mx-0" />
          <p className="mx-auto mt-10 max-w-md animate-fadeUp leading-relaxed text-ink/75 [animation-delay:500ms] lg:mx-0">
            The heart and the hands behind the house — and the reason every Dik Atelier piece is chosen with as much
            care as it is made.
          </p>
        </div>
      </section>

      {/* Story — placeholder text, replace with your own */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-luxe grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <FadeIn>
            <p className="eyebrow">Her Story</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              A love for cloth,
              <br />
              <em className="text-gold-dark">a life in colour</em>
            </h2>
          </FadeIn>
          <FadeIn delay={150} className="space-y-6 leading-relaxed text-ink/75">
            <p>
              Dikshita grew up surrounded by the textiles of India — the rustle of a grandmother&rsquo;s silk saree, the
              patient work of a local tailor, the colour of festival evenings. Those early memories became a lifelong love
              for beautiful clothes and the people who make them.
            </p>
            <p>
              She founded Dik Atelier to bring that love to the modern woman: heirloom craft you can wear every day, and
              western pieces made with the same quiet care. Every collection begins with her own sketches and her own
              visits to the artisans who bring them to life.
            </p>
            <blockquote className="border-l-2 border-gold pl-6 font-serif text-2xl italic leading-snug text-ink sm:text-3xl">
              &ldquo;I want every woman to feel the story in what she wears.&rdquo;
            </blockquote>
            <p className="text-xs uppercase tracking-[0.2em] text-stone-450">
              Placeholder text — replace with Dikshita&rsquo;s own story
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-luxe py-24 sm:py-32">
        <FadeIn className="mx-auto mb-16 max-w-xl text-center">
          <p className="eyebrow">Moments</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">The Gallery</h2>
        </FadeIn>
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {gallery.map((photo, i) => (
            <FadeIn key={photo.src.src} delay={(i % 3) * 120} className="mb-6 break-inside-avoid">
              <div className="group overflow-hidden bg-cream">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link href="/about" className="btn-outline">
            Read Our Story
          </Link>
        </div>
      </section>
    </>
  );
}
