import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Newsletter from "@/components/Newsletter";
import ProductCard from "@/components/ProductCard";
import { ArrowIcon } from "@/components/Icons";
import { getNewArrivals, sections, siteImages, type Section } from "@/data/products";

export default function HomePage() {
  const arrivals = getNewArrivals(8);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink">
        <Image
          src={siteImages.hero}
          alt="Model wearing a hand-embroidered floral lehenga by the sea"
          fill
          priority
          sizes="100vw"
          className="animate-slowZoom object-cover object-[50%_30%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/35 to-ink/70" />
        {/* Extra soft shade behind the text in the lower part of the image */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/75 via-ink/35 to-transparent" aria-hidden />
        <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-ivory">
          <p className="eyebrow animate-fadeUp text-gold-light [animation-delay:200ms]">
            Autumn · Winter Collection
          </p>
          <h1 className="mt-4 animate-fadeUp text-5xl font-light tracking-[0.12em] [animation-delay:400ms] sm:text-[76px] sm:leading-none lg:text-[100px]">
            DIK ATELIER
          </h1>
          <p className="mt-4 animate-fadeUp font-serif text-xl italic text-ivory/85 [animation-delay:650ms] sm:text-2xl">
            Woven in tradition, styled for today.
          </p>
          <Link href="#collections" className="btn-light mt-8 animate-fadeUp [animation-delay:900ms]">
            Explore Collection
          </Link>
        </div>
        <div className="absolute bottom-6 left-1/2 z-10 h-8 w-px -translate-x-1/2 bg-ivory/40" aria-hidden />
      </section>

      {/* Collection tiles */}
      <section id="collections" className="container-luxe scroll-mt-24 py-24 sm:py-32">
        <FadeIn className="mx-auto mb-16 max-w-xl text-center">
          <p className="eyebrow">The Collections</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">Two worlds, one sensibility</h2>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {(Object.keys(sections) as Section[]).map((key, i) => {
            const s = sections[key];
            return (
              <FadeIn key={key} delay={i * 150}>
                <Link href={`/${key}`} className="group relative block aspect-[4/5] overflow-hidden bg-cream">
                  <Image
                    src={s.image}
                    alt={`${s.name} collection`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-ink/0 transition-opacity duration-700 group-hover:opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 p-8 text-ivory sm:p-12">
                    <p className="eyebrow text-gold-light">{s.tagline}</p>
                    <h3 className="mt-3 text-5xl sm:text-6xl">{s.name}</h3>
                    <span className="mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-luxe">
                      Discover
                      <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-2" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* New arrivals */}
      <section className="border-t border-ink/10 py-24 sm:py-32">
        <div className="container-luxe">
          <FadeIn className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Just In</p>
              <h2 className="mt-4 text-4xl sm:text-5xl">New Arrivals</h2>
            </div>
            <div className="flex gap-8 text-[11px] uppercase tracking-luxe">
              <Link href="/traditional" className="link-underline">Shop Traditional</Link>
              <Link href="/western" className="link-underline">Shop Western</Link>
            </div>
          </FadeIn>
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-6 sm:gap-y-14 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {arrivals.map((p, i) => (
              <FadeIn key={p.id} delay={(i % 4) * 100} className="w-[68%] shrink-0 snap-start sm:w-auto">
                <ProductCard product={p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section className="bg-ivory pb-24 sm:pb-32">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <FadeIn className="relative aspect-[4/5] overflow-hidden bg-cream lg:order-2">
            <Image
              src={siteImages.story}
              alt="Garments hanging in the Dik Atelier studio"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </FadeIn>
          <FadeIn delay={150} className="max-w-lg">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Where the loom
              <br />
              <em className="text-gold-dark">meets the line</em>
            </h2>
            <div className="mt-8 space-y-5 leading-relaxed text-ink/75">
              <p>
                Dik Atelier began with a simple belief: that the textiles of India — their weaves, their embroidery,
                their patience — deserve to be worn every day, not just kept for occasions.
              </p>
              <p>
                We work hand in hand with weavers in Kanchipuram and Varanasi, embroiderers in Lucknow and block printers
                in Bagru, and bring the same care to our western collection, cut in natural fabrics in our studio.
              </p>
            </div>
            <Link href="/about" className="btn-outline mt-10">
              Read Our Story
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Promise strip */}
      <section className="border-y border-ink/10">
        <div className="container-luxe grid divide-y divide-ink/10 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Artisan Made", "Handcrafted with master karigars"],
            ["Complimentary Shipping", "On all orders above ₹5,000"],
            ["Easy Exchanges", "Within 7 days of delivery"],
          ].map(([title, text]) => (
            <div key={title} className="px-6 py-10">
              <p className="font-serif text-xl">{title}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-stone-450">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="-mb-24">
        <Newsletter />
      </div>
    </>
  );
}
