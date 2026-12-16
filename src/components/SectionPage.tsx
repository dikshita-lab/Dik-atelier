import Image from "next/image";
import ProductListing from "./ProductListing";
import { sections, type Section } from "@/data/products";

export default function SectionPage({ section, category }: { section: Section; category?: string }) {
  const s = sections[section];
  return (
    <>
      <section className="relative h-[46vh] min-h-[340px] overflow-hidden bg-ink">
        <Image
          src={s.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-slowZoom object-cover object-[50%_25%] opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-ink/10" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-ivory">
          <p className="eyebrow animate-fadeUp text-gold-light">{s.tagline}</p>
          <h1 className="mt-4 animate-fadeUp text-5xl [animation-delay:200ms] sm:text-7xl">{s.name}</h1>
          <p className="mt-5 max-w-xl animate-fadeUp text-sm leading-relaxed text-ivory/80 [animation-delay:400ms]">
            {s.intro}
          </p>
        </div>
      </section>
      <ProductListing key={category ?? "all"} section={section} initialCategory={category} />
    </>
  );
}
