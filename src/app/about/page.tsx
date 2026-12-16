import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { sections, siteImages } from "@/data/products";

export const metadata: Metadata = {
  title: "About",
  description: "The story of Dik Atelier — woven in tradition, styled for today.",
};

const values = [
  {
    title: "The Hand",
    text: "Every traditional piece passes through the hands of master artisans — weavers, embroiderers, dyers and block printers whose craft has been handed down for generations.",
  },
  {
    title: "The Cloth",
    text: "We choose natural, breathable fabrics — pure silks, cotton mul, chanderi, linen and wool — sourced responsibly and made to last.",
  },
  {
    title: "The Line",
    text: "Our western collection is designed in-house with a quiet, modern eye: considered tailoring and silhouettes that feel as good as they look.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-luxe py-20 text-center sm:py-28">
        <p className="eyebrow animate-fadeUp">Our Story</p>
        <h1 className="mx-auto mt-6 max-w-4xl animate-fadeUp text-5xl leading-tight [animation-delay:150ms] sm:text-7xl">
          Woven in tradition, <em className="text-gold-dark">styled for today.</em>
        </h1>
      </section>

      <FadeIn className="relative h-[60vh] min-h-[360px] w-full overflow-hidden bg-cream">
        <Image src={siteImages.about} alt="Inside the Dik Atelier studio" fill sizes="100vw" className="object-cover" />
      </FadeIn>

      <section className="container-luxe grid gap-12 py-24 sm:py-32 lg:grid-cols-2 lg:gap-24">
        <FadeIn>
          <h2 className="text-4xl leading-tight sm:text-5xl">A house built on patience</h2>
        </FadeIn>
        <FadeIn delay={150} className="space-y-6 leading-relaxed text-ink/75">
          <p>
            Dik Atelier was founded to bring India&rsquo;s textile heritage into the modern wardrobe. We believe a
            Kanjivaram woven over weeks, or a chikankari kurta embroidered stitch by stitch, belongs in everyday life — not
            only at the back of the cupboard.
          </p>
          <p>
            Alongside our traditional collection, we design a western line with the same values: honest fabrics, careful
            construction and pieces you will reach for again and again.
          </p>
          <p>
            We make in small batches, work directly with artisan clusters and pay fairly for their time and skill. Every
            piece carries their story — and now, yours.
          </p>
        </FadeIn>
      </section>

      <section className="bg-cream py-24 sm:py-32">
        <div className="container-luxe grid gap-14 md:grid-cols-3">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 120} className="text-center">
              <p className="font-serif text-5xl text-gold">0{i + 1}</p>
              <h3 className="mt-4 text-3xl">{v.title}</h3>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-ink/70">{v.text}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="container-luxe grid gap-6 py-24 md:grid-cols-2">
        {(["traditional", "western"] as const).map((key) => (
          <Link key={key} href={`/${key}`} className="group relative block aspect-[16/10] overflow-hidden bg-cream">
            <Image
              src={sections[key].image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_25%] transition-transform duration-[1600ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-ink/30 transition-colors duration-700 group-hover:bg-ink/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-4xl text-ivory sm:text-5xl">Shop {sections[key].name}</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
