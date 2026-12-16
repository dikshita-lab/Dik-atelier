import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/traditional", label: "Traditional" },
      { href: "/western", label: "Western" },
      { href: "/traditional?category=sarees", label: "Sarees" },
      { href: "/western?category=dresses", label: "Dresses" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { href: "/shipping", label: "Shipping" },
      { href: "/returns", label: "Returns & Exchanges" },
      { href: "/contact", label: "Contact Us" },
      { href: "/bag", label: "Shopping Bag" },
    ],
  },
  {
    title: "The House",
    links: [
      { href: "/about", label: "Our Story" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ivory">
      <div className="container-luxe grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-serif text-3xl tracking-[0.2em]">DIK ATELIER</p>
          <p className="mt-4 max-w-xs font-serif text-lg italic text-ivory/60">
            Woven in tradition, styled for today.
          </p>
          <div className="mt-8 h-px w-16 bg-gold" />
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="eyebrow mb-6 text-gold-light">{col.title}</p>
            <ul className="space-y-3 text-sm text-ivory/70">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline transition-colors hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-[11px] uppercase tracking-[0.2em] text-ivory/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Dik Atelier. All rights reserved.</p>
          <p>Crafted in India</p>
        </div>
      </div>
    </footer>
  );
}
